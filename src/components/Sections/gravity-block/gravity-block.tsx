import React, { useEffect, useRef } from "react";
import Matter from "matter-js";
import "./gravity-block.scss";

export const GravityBlock: React.FC = () => {
  // 1. Use React Refs instead of querying the DOM directly
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    let animFrameId: number;
    let engine: Matter.Engine;
    let syncMouse: () => void;

    const init = () => {
      const container = containerRef.current;
      // Filter out any null refs just in case
      const items = itemsRef.current.filter((el): el is HTMLParagraphElement => el !== null);

      if (!container || items.length === 0) return;

      const { Engine, Bodies, Composite, Mouse, MouseConstraint } = Matter;

      container.style.position = "relative";
      container.style.overflow = "hidden";

      // Safe fallback dimensions if offsets are 0
      const W = container.offsetWidth || 1200;
      const H = container.offsetHeight || 633;

      engine = Engine.create();
      const world = engine.world;

      // Boundaries
      const ground = Bodies.rectangle(W / 2, H + 50, W, 100, { isStatic: true });
      const leftWall = Bodies.rectangle(-50, H / 2, 100, H, { isStatic: true });
      const rightWall = Bodies.rectangle(W + 50, H / 2, 100, H, { isStatic: true });
      const ceiling = Bodies.rectangle(W / 2, -50, W, 100, { isStatic: true });
      
      // Do not add ceiling initially to prevent spawning items from getting trapped above it
      Composite.add(world, [ground, leftWall, rightWall]);

      // Item bodies
      const itemBodies = items.map((el) => {
        const width = el.offsetWidth || 140;
        const height = el.offsetHeight || 60;

        el.style.position = "absolute";
        el.style.top = "0";
        el.style.left = "0";
        el.style.margin = "0";

        const x = Math.random() * (W - width) + width / 2;
        const y = Math.random() * -800 - height;

        const body = Bodies.rectangle(x, y, width, height, {
          restitution: 0.5,
          friction: 0.1,
          chamfer: { radius: height / 2 },
        });

        return { body, element: el, width, height };
      });

      Composite.add(world, itemBodies.map((ib) => ib.body));

      // Mouse constraint with offset sync
      const mouse = Mouse.create(container);
      syncMouse = () => {
        const r = container.getBoundingClientRect();
        mouse.offset.x = r.left + window.scrollX;
        mouse.offset.y = r.top + window.scrollY;
      };
      
      window.addEventListener("scroll", syncMouse);
      window.addEventListener("resize", syncMouse);

      Composite.add(
        world,
        MouseConstraint.create(engine, {
          mouse,
          constraint: { stiffness: 0.5, render: { visible: false } },
        })
      );

      // Animation loop
      let ceilingAdded = false;
      const run = () => {
        itemBodies.forEach(({ body, element, width, height }) => {
          const { x, y } = body.position;
          element.style.transform = `translate(${x - width / 2}px, ${y - height / 2}px) rotate(${body.angle}rad)`;
        });

        // Add the ceiling once all bodies have dropped below y = 0
        if (!ceilingAdded && itemBodies.every(({ body }) => body.position.y > 0)) {
          Composite.add(world, [ceiling]);
          ceilingAdded = true;
        }

        Engine.update(engine, 1000 / 60);
        animFrameId = requestAnimationFrame(run);
      };
      
      run();
    };

    // Small delay so React has painted the DOM with real dimensions
    const timer = setTimeout(init, 150);

    // 2. Comprehensive Cleanup Function
    return () => {
      clearTimeout(timer);
      if (animFrameId) cancelAnimationFrame(animFrameId);
      
      // Remove event listeners safely
      if (syncMouse) {
        window.removeEventListener("scroll", syncMouse);
        window.removeEventListener("resize", syncMouse);
      }
      
      // Clear Matter.js world/engine to prevent Strict Mode duplicates
      if (engine) {
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
    };
  }, []);

  return (
    <section className="client-area contact-page">
      <div className="container large">
        <div className="client-area-inner">
          <div className="section-content">
            <div className="section-title-wrapper">
              <div className="title-wrapper">
                <span className="section__subtitle wow fadeInUp mb-4" data-wow-delay=".2s">
                  <span></span>Will Change
                </span>
                <h2 className="section-title word-anim original-black split-text-reveal">
                  <span>Client:</span> Helping brands to grow and say their success stories to the world.
                </h2>
              </div>
            </div>
            <div className="text-wrapper fade-anim">
              <p className="text">
                We're a great team of creatives with the strongest capabilities
                to help progressive fields achieve their goals. With the best
                talent on every project done successfully.
              </p>
            </div>
          </div>

          {/* 3. Attach containerRef here */}
          <div
            ref={containerRef}
            className="client-capsule-wrapper-box"
            data-t-throwable-scene="true"
          >
            {[...Array(15)].map((_, i) => (
              // 4. Populate itemsRef array dynamically
              <p 
                key={i} 
                ref={(el) => { itemsRef.current[i] = el; }} 
                data-t-throwable-el=""
              >
                <span
                  className={`client-box${
                    [2, 5, 6, 8, 10].includes(i) ? " bg-theme" : ""
                  }`}
                >
                  <img
                    src={`/assets/imgs/gravity-block/service_icn${
                      i === 0 ? "" : `-${i}`
                    }.png`}
                    alt={`Client Logo ${i + 1}`}
                  />
                </span>
              </p>
            ))}
          </div>

          <div className="lines-wrapper">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="line" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GravityBlock;