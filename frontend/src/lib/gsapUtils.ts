import gsap from 'gsap';

export function animateCheckmark(svgElement: SVGElement | null) {
  if (!svgElement) return;
  try {
    const path = svgElement.querySelector('path');
    if (!path) return;
    const length = (path as any).getTotalLength ? (path as any).getTotalLength() : 100;
    gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' });
  } catch (e) {
    // ignore if gsap not available
  }
}
