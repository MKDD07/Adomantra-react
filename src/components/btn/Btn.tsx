import React from "react";

interface BtnProps {
  text: string;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
}

export const Btn: React.FC<BtnProps> = ({
  text,
  href,
  className = "",
  type,
  onClick,
}) => {
  const btnContent = (
    <span className="btn-wrap">
      <span className="text-one">{text}</span>
      <span className="text-two">{text}</span>
    </span>
  );

  if (type) {
    return (
      <button type={type} className={`rr-btn ${className}`} onClick={onClick as any}>
        {btnContent}
      </button>
    );
  }

  return (
    <a href={href || "#"} className={`rr-btn ${className}`} onClick={onClick as any}>
      {btnContent}
    </a>
  );
};
