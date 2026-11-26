"use client";

import "./SelectedProjects.css";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projectsData } from "@/data/projects";

export function SelectedProjects() {
  const railRef = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ left: false, right: false });

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let drag: { id: number; x: number; y: number; left: number; card: HTMLElement; moved: boolean; started: number } | null = null;
    let suppressClick = false;

    function measure() {
      if (!rail) return;
      const left = rail.scrollLeft > 1;
      const right = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
      setEnds(previous => previous.left === left && previous.right === right ? previous : { left, right });
    }

    function start(event: PointerEvent) {
      if (!rail || !event.isPrimary || event.button !== 0) return;
      const summary = event.target instanceof Element ? event.target.closest("summary") : null;
      const card = summary?.closest<HTMLElement>("[data-project]");
      if (!card || !summary) return;
      suppressClick = false;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: rail.scrollLeft, card, moved: false, started: performance.now() };
      card.dataset.held = "true";
      summary.setPointerCapture(event.pointerId);
    }

    function move(event: PointerEvent) {
      if (!rail || !drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      rail.scrollLeft = drag.left - dx;
    }

    function release(event?: PointerEvent | Event) {
      if (!drag || (event && "pointerId" in event && event.pointerId !== drag.id)) return;
      suppressClick = drag.moved || performance.now() - drag.started > 380;
      delete drag.card.dataset.held;
      drag = null;
    }

    function afterDrag(event: MouseEvent) {
      if (event.detail > 0 && suppressClick) {
        event.preventDefault();
        event.stopPropagation();
      }
      suppressClick = false;
    }

    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    Array.from(rail.children).forEach(card => observer.observe(card));
    measure();
    rail.addEventListener("scroll", measure, { passive: true });
    rail.addEventListener("pointerdown", start);
    rail.addEventListener("pointermove", move);
    rail.addEventListener("pointerup", release);
    rail.addEventListener("pointercancel", release);
    rail.addEventListener("lostpointercapture", release);
    rail.addEventListener("click", afterDrag, true);
    window.addEventListener("blur", release);
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", measure);
      rail.removeEventListener("pointerdown", start);
      rail.removeEventListener("pointermove", move);
      rail.removeEventListener("pointerup", release);
      rail.removeEventListener("pointercancel", release);
      rail.removeEventListener("lostpointercapture", release);
      rail.removeEventListener("click", afterDrag, true);
      window.removeEventListener("blur", release);
      release();
    };
  }, []);

  // Reveal each photo once as it comes into view, including later cards in the rail.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.15) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        const animation = entry.target.animate(
          [{ opacity: 0.65, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }],
          { duration: 430, delay, easing: "cubic-bezier(.2,.75,.25,1)", fill: "backwards" }
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
        delay = Math.min(delay + 45, 135);
      }
    }, { threshold: 0.15 });
    rail.querySelectorAll(".vp-photo").forEach(photo => observer.observe(photo));
    function stopAnimations() {
      animations.forEach(animation => animation.cancel());
      animations.clear();
    }
    preference.addEventListener("change", stopAnimations);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", stopAnimations);
      stopAnimations();
    };
  }, []);

  function step(direction: number) {
    const rail = railRef.current;
    if (!rail) return;
    const first = rail.firstElementChild;
    const distance = (first?.getBoundingClientRect().width ?? rail.clientWidth)
      + (parseFloat(getComputedStyle(rail).columnGap) || 0);
    rail.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }

  return (
    <section id="projects" aria-labelledby="selected-projects-title" className="vedha-projects">
      <div className="vp-heading">
        <p className="vp-label"><span aria-hidden="true">01</span><i aria-hidden="true" />Featured projects</p>
        <div>
          <h2 id="selected-projects-title">Selected <em>projects,</em><br /><em>shaped</em> by Chennai.</h2>
          <p className="vp-intro">A closer look at our residential, commercial and interior design work.</p>
        </div>
      </div>
      <div ref={railRef} className="vp-rail" tabIndex={0} role="region" aria-label="Project gallery"
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {projectsData.map((project, index) => (
          <details key={project.id} data-project="" className="vp-card">
            <summary aria-label={`Details for ${project.title}`}>
              <span className="vp-photo">
                <Image src={project.image} alt={project.title} fill draggable={false}
                  sizes="(max-width: 640px) 76vw, (max-width: 900px) 40vw, (max-width: 1560px) 27vw, 420px"
                  style={{ objectFit: "cover", objectPosition: "center" }} />
                <span className="vp-tags"><span>{project.category}</span></span>
                <span className="vp-view" aria-hidden="true">
                  <span className="vp-view-open">View details</span>
                  <span className="vp-view-close">Hide details</span>
                  <span className="vp-plus" />
                </span>
              </span>
              <span className="vp-caption">
                <strong>{project.title}</strong>
                <small aria-hidden="true">{String(index + 1).padStart(2, "0")}</small>
              </span>
              <span className="vp-location">{project.location}</span>
            </summary>
            <div className="vp-details">
              <p>{project.description}</p>
              <p className="vp-facts"><span>{project.year}</span>{project.stats && <span>{project.stats.label} · {project.stats.value}</span>}</p>
            </div>
          </details>
        ))}
      </div>
      <div className="vp-controls" aria-label="Gallery controls">
        <button type="button" onClick={() => step(-1)} disabled={!ends.left} aria-label="Previous projects"><ChevronLeft size={18} /></button>
        <button type="button" onClick={() => step(1)} disabled={!ends.right} aria-label="Next projects"><ChevronRight size={18} /></button>
      </div>
    </section>
  );
}
