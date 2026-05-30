"use client"

import * as React from "react"

// ─── Constants ───────────────────────────────────────────────────────────────
const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

// ─── Context ─────────────────────────────────────────────────────────────────
interface SidebarContextType {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (value: boolean | ((prev: boolean) => boolean)) => void
  isMobile: boolean
  openMobile: boolean
  setOpenMobile: (value: boolean | ((prev: boolean) => boolean)) => void
  toggleSidebar: () => void
}

const SidebarContext = React.createContext<SidebarContextType | null>(null)

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }
  return context
}

// ─── Provider ────────────────────────────────────────────────────────────────
interface SidebarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className = "",
  style,
  children,
  ...props
}: SidebarProviderProps) {
  const [isMobile, setIsMobile] = React.useState(false)
  const [openMobile, setOpenMobile] = React.useState(false)
  const [_open, _setOpen] = React.useState(defaultOpen)

  const open = openProp ?? _open

  const setOpen = React.useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      const openState = typeof value === "function" ? (value as (prev: boolean) => boolean)(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  const toggleSidebar = React.useCallback(() => {
    return isMobile
      ? setOpenMobile((prev: boolean) => !prev)
      : setOpen((prev: boolean) => !prev)
  }, [isMobile, setOpen])

  // Detect mobile
  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Keyboard shortcut Ctrl/Cmd + B
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  const state = (open ? "expanded" : "collapsed") as "expanded" | "collapsed"

  const contextValue = React.useMemo<SidebarContextType>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        className={`d-flex min-vh-100 w-100 p-4 ${className}`}
        style={style}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

// ─── Sidebar ─────────────────────────────────────────────────────────────────
interface SidebarProps extends React.ComponentProps<"div"> {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className = "",
  children,
  ...props
}: SidebarProps) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

  const SIDEBAR_WIDTH = "100%"
  const SIDEBAR_WIDTH_ICON = "48px"

  // Non-collapsible: always visible fixed-width column
  if (collapsible === "none") {
    return (
      <div
        className={`d-flex flex-column ${className}`}
        style={{ width: SIDEBAR_WIDTH }}
        {...props}
      >
        {children}
      </div>
    )
  }

  // Mobile: Bootstrap offcanvas
  if (isMobile) {
    return (
      <>
        {/* Backdrop */}
        {openMobile && (
          <div
            className="offcanvas-backdrop fade show"
            onClick={() => setOpenMobile(false)}
          />
        )}
        <div
          className={`offcanvas offcanvas-${side === "left" ? "start" : "end"} bg-dark text-white ${openMobile ? "show" : ""} ${className}`}
          style={{ width: "288px", visibility: openMobile ? "visible" : "hidden" }}
          tabIndex={-1}
          {...props}
        >
          <div className="offcanvas-header border-bottom ">
            <h6 className="offcanvas-title text-white mb-0">Menu</h6>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={() => setOpenMobile(false)}
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body p-0 d-flex flex-column">
            {children}
          </div>
        </div>
      </>
    )
  }

  // Desktop sidebar
  const isCollapsed = state === "collapsed"
  const isIcon = collapsible === "icon"
  const isOffcanvas = collapsible === "offcanvas"

  const sidebarWidth = isCollapsed
    ? isIcon
      ? SIDEBAR_WIDTH_ICON
      : "0px"
    : SIDEBAR_WIDTH

  const isFloating = variant === "floating" || variant === "inset"

  return (
    <div
      className={`d-none d-md-flex flex-column bg-dark text-white flex-shrink-0 ${className}`}
      style={{
        width: sidebarWidth,
        overflow: "hidden",
        transition: "width 0.2s ease-linear",
        position: "relative",
        ...(isFloating
          ? { borderRadius: "0.5rem", margin: "0.5rem", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }
          : side === "left"
          ? { borderRight: "1px solid rgba(255,255,255,0.1)" }
          : { borderLeft: "1px solid rgba(255,255,255,0.1)" }),
      }}
      {...props}
    >
      {children}
    </div>
  )
}

// ─── Trigger ─────────────────────────────────────────────────────────────────
interface SidebarTriggerProps extends React.ComponentProps<"button"> {}

function SidebarTrigger({ className = "", onClick, children, ...props }: SidebarTriggerProps) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      type="button"
      className={`btn btn-outline-secondary btn-sm d-flex align-items-center justify-content-center ${className}`}
      style={{ width: "32px", height: "32px", padding: 0 }}
      onClick={(e) => {
        onClick?.(e)
        toggleSidebar()
      }}
      aria-label="Toggle Sidebar"
      {...props}
    >
      {children || (
        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
          <path d="M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3zm5 0v10h9a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H5zM4 4H2v1h2V4zm0 2H2v1h2V6zm0 2H2v1h2V8z" />
        </svg>
      )}
    </button>
  )
}

// ─── Rail (resize handle) ─────────────────────────────────────────────────────
interface SidebarRailProps extends React.ComponentProps<"button"> {}

function SidebarRail({ className = "", ...props }: SidebarRailProps) {
  const { toggleSidebar } = useSidebar()

  return (
    <button
      type="button"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      className={`btn border-0 p-0 position-absolute top-0 end-0 h-100 ${className}`}
      style={{ width: "4px", cursor: "col-resize", background: "transparent" }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      {...props}
    />
  )
}

// ─── Inset main content ───────────────────────────────────────────────────────
interface SidebarInsetProps extends React.ComponentProps<"main"> {}

function SidebarInset({ className = "", ...props }: SidebarInsetProps) {
  return (
    <main
      className={`flex-grow-1 bg-white overflow-auto ${className}`}
      {...props}
    />
  )
}

// ─── Input ───────────────────────────────────────────────────────────────────
interface SidebarInputProps extends React.ComponentProps<"input"> {}

function SidebarInput({ className = "", ...props }: SidebarInputProps) {
  return (
    <input
      className={`form-control form-control-sm  ${className}`}
      style={{ height: "32px" }}
      {...props}
    />
  )
}

// ─── Header ──────────────────────────────────────────────────────────────────
interface SidebarHeaderProps extends React.ComponentProps<"div"> {}

function SidebarHeader({ className = "", ...props }: SidebarHeaderProps) {
  return (
    <div
      className={`d-flex gap-2 p-2  f-jcsb f-aic ${className}`}
      {...props}
    />
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────
interface SidebarFooterProps extends React.ComponentProps<"div"> {}

function SidebarFooter({ className = "", ...props }: SidebarFooterProps) {
  return (
    <div
      className={`d-flex flex-column gap-2 p-2 mt-auto ${className}`}
      {...props}
    />
  )
}

// ─── Separator ───────────────────────────────────────────────────────────────
interface SidebarSeparatorProps extends React.ComponentProps<"hr"> {}

function SidebarSeparator({ className = "", ...props }: SidebarSeparatorProps) {
  return (
    <hr
      className={` mx-2 my-1 ${className}`}
      {...props}
    />
  )
}

// ─── Content (scrollable area) ───────────────────────────────────────────────
interface SidebarContentProps extends React.ComponentProps<"div"> {}

function SidebarContent({ className = "", ...props }: SidebarContentProps) {
  return (
    <div
      className={`flex-grow-1 overflow-auto d-flex flex-column gap-0 ${className}`}
      style={{ minHeight: 0 }}
      {...props}
    />
  )
}

// ─── Group ───────────────────────────────────────────────────────────────────
interface SidebarGroupProps extends React.ComponentProps<"div"> {}

function SidebarGroup({ className = "", ...props }: SidebarGroupProps) {
  return (
    <div
      className={`position-relative d-flex flex-column w-100 p-2 ${className}`}
      {...props}
    />
  )
}

// ─── Group Label ─────────────────────────────────────────────────────────────
interface SidebarGroupLabelProps extends React.ComponentProps<"div"> {
  asChild?: boolean
}

function SidebarGroupLabel({ className = "", asChild = false, ...props }: SidebarGroupLabelProps) {
  const Comp = asChild ? "div" : "div"
  return (
    <Comp
      className={`d-flex align-items-center px-2 mb-1 text-uppercase fw-semibold ${className}`}
      style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", height: "32px" }}
      {...props}
    />
  )
}

// ─── Group Action ─────────────────────────────────────────────────────────────
interface SidebarGroupActionProps extends React.ComponentProps<"button"> {}

function SidebarGroupAction({ className = "", ...props }: SidebarGroupActionProps) {
  return (
    <button
      type="button"
      className={`btn btn-sm position-absolute top-0 end-0 mt-2 me-2 p-0 d-flex align-items-center justify-content-center text-white-50 border-0 ${className}`}
      style={{ width: "20px", height: "20px", background: "transparent" }}
      {...props}
    />
  )
}

// ─── Group Content ───────────────────────────────────────────────────────────
interface SidebarGroupContentProps extends React.ComponentProps<"div"> {}

function SidebarGroupContent({ className = "", ...props }: SidebarGroupContentProps) {
  return (
    <div
      className={`w-100 ${className}`}
      style={{ fontSize: "0.875rem" }}
      {...props}
    />
  )
}

// ─── Menu (ul) ───────────────────────────────────────────────────────────────
interface SidebarMenuProps extends React.ComponentProps<"ul"> {}

function SidebarMenu({ className = "", ...props }: SidebarMenuProps) {
  return (
    <ul
      className={`list-unstyled mb-0 d-flex flex-column gap-0 w-100 ${className}`}
      {...props}
    />
  )
}

// ─── Menu Item (li) ──────────────────────────────────────────────────────────
interface SidebarMenuItemProps extends React.ComponentProps<"li"> {}

function SidebarMenuItem({ className = "", ...props }: SidebarMenuItemProps) {
  return (
    <li
      className={`position-relative ${className}`}
      {...props}
    />
  )
}

// ─── Menu Button ─────────────────────────────────────────────────────────────
interface SidebarMenuButtonProps extends React.ComponentProps<"button"> {
  asChild?: boolean
  isActive?: boolean
  size?: "default" | "sm" | "lg"
  tooltip?: string | { children: React.ReactNode }
}

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  size = "default",
  tooltip,
  className = "",
  children,
  ...props
}: SidebarMenuButtonProps) {
  const Comp = (asChild ? "div" : "button") as any
  const { state, isMobile } = useSidebar()

  const heightMap: Record<string, string> = { default: "32px", sm: "28px", lg: "48px" }
  const fontSizeMap: Record<string, string> = { default: "0.875rem", sm: "0.75rem", lg: "0.875rem" }

  const btn = (
    <Comp
      type={asChild ? undefined : "button"}
      className={`
        btn border-0 w-100 text-start d-flex align-items-center gap-2
        px-2 rounded text-white
        ${isActive ? "bg-primary fw-medium" : ""}
        ${className}
      `}
      style={{
        height: heightMap[size] || "32px",
        fontSize: fontSizeMap[size] || "0.875rem",
        background: isActive ? undefined : "transparent",
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
        if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.1)"
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
        if (!isActive) e.currentTarget.style.background = "transparent"
      }}
      {...props}
    >
      {children}
    </Comp>
  )

  // Show Bootstrap tooltip when sidebar is collapsed (icon mode)
  if (tooltip && state === "collapsed" && !isMobile) {
    const tooltipText = typeof tooltip === "string" ? tooltip : (tooltip as any).children
    return (
      <span title={tooltipText} data-bs-toggle="tooltip" data-bs-placement="right">
        {btn}
      </span>
    )
  }

  return btn
}

// ─── Menu Action ─────────────────────────────────────────────────────────────
interface SidebarMenuActionProps extends React.ComponentProps<"button"> {
  showOnHover?: boolean
}

function SidebarMenuAction({
  className = "",
  showOnHover = false,
  ...props
}: SidebarMenuActionProps) {
  return (
    <button
      type="button"
      className={`
        btn btn-sm border-0 position-absolute end-0 top-50 translate-middle-y
        d-flex align-items-center justify-content-center p-0 text-white-50
        ${showOnHover ? "opacity-0" : ""}
        ${className}
      `}
      style={{
        width: "20px",
        height: "20px",
        background: "transparent",
        marginRight: "4px",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      {...props}
    />
  )
}

// ─── Menu Badge ──────────────────────────────────────────────────────────────
interface SidebarMenuBadgeProps extends React.ComponentProps<"span"> {}

function SidebarMenuBadge({ className = "", ...props }: SidebarMenuBadgeProps) {
  return (
    <span
      className={`badge bg-secondary position-absolute end-0 top-50 translate-middle-y me-1 ${className}`}
      style={{ fontSize: "0.65rem", pointerEvents: "none", userSelect: "none" }}
      {...props}
    />
  )
}

// ─── Menu Skeleton ───────────────────────────────────────────────────────────
interface SidebarMenuSkeletonProps extends React.ComponentProps<"div"> {
  showIcon?: boolean
}

function SidebarMenuSkeleton({ className = "", showIcon = false, ...props }: SidebarMenuSkeletonProps) {
  const [width] = React.useState(() => `${Math.floor(Math.random() * 40) + 50}%`)

  return (
    <div
      className={`d-flex align-items-center gap-2 rounded px-2 ${className}`}
      style={{ height: "32px" }}
      {...props}
    >
      {showIcon && (
        <div
          className="placeholder rounded"
          style={{ width: "16px", height: "16px", background: "rgba(255,255,255,0.15)" }}
        />
      )}
      <div
        className="placeholder rounded"
        style={{ height: "12px", width, background: "rgba(255,255,255,0.15)" }}
      />
    </div>
  )
}

// ─── Sub Menu ─────────────────────────────────────────────────────────────────
interface SidebarMenuSubProps extends React.ComponentProps<"ul"> {}

function SidebarMenuSub({ className = "", ...props }: SidebarMenuSubProps) {
  return (
    <ul
      className={`list-unstyled mb-0 d-flex flex-column gap-1 py-1 ${className}`}
      style={{
        marginLeft: "14px",
        paddingLeft: "10px",
        borderLeft: "1px solid rgba(255,255,255,0.15)",
        fontSize: "0.875rem",
      }}
      {...props}
    />
  )
}

// ─── Sub Item ────────────────────────────────────────────────────────────────
interface SidebarMenuSubItemProps extends React.ComponentProps<"li"> {}

function SidebarMenuSubItem({ className = "", ...props }: SidebarMenuSubItemProps) {
  return (
    <li
      className={`position-relative ${className}`}
      {...props}
    />
  )
}

// ─── Sub Button ──────────────────────────────────────────────────────────────
interface SidebarMenuSubButtonProps extends React.ComponentProps<"a"> {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className = "",
  children,
  ...props
}: SidebarMenuSubButtonProps) {
  const Comp = (asChild ? "div" : "a") as any

  return (
    <Comp
      className={`
        d-flex align-items-center gap-2 px-2 rounded text-decoration-none
        ${isActive ? "text-white fw-medium" : "text-white-50"}
        ${size === "sm" ? "" : ""}
        ${className}
      `}
      style={{
        height: "28px",
        fontSize: size === "sm" ? "0.75rem" : "0.875rem",
        overflow: "hidden",
        whiteSpace: "nowrap",
        cursor: "pointer",
        background: isActive ? "rgba(255,255,255,0.1)" : "transparent",
      }}
      onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
        if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.1)"
        if (!isActive) e.currentTarget.style.color = "white"
      }}
      onMouseLeave={(e: React.MouseEvent<HTMLElement>) => {
        if (!isActive) e.currentTarget.style.background = "transparent"
        if (!isActive) e.currentTarget.style.color = ""
      }}
      {...props}
    >
      {children}
    </Comp>
  )
}

// ─── Exports ──────────────────────────────────────────────────────────────────
export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
}