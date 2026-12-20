// Keep the still image for reduced motion, even after the preview scrolls into view.
if ('IntersectionObserver' in window) {
  const previews = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue

      entry.target.querySelector('source').media = '(prefers-reduced-motion: reduce)'
      observer.unobserve(entry.target)
    }
  }, { rootMargin: '200px 0px' })

  document.querySelectorAll('.preview').forEach(preview => previews.observe(preview))
}
