if ('IntersectionObserver' in window) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const previews = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue

      observer.unobserve(entry.target)
      const still = entry.target.querySelector('source')
      if (still.media === reducedMotion.media) continue

      // Leave the still in place until the animation loads, including on slow connections.
      const animation = new Image()
      animation.fetchPriority = 'low'
      animation.onload = () => { still.media = reducedMotion.media }
      animation.src = entry.target.querySelector('img').src
    }
  }, { rootMargin: '400px 0px' })

  function observePreviews() {
    if (reducedMotion.matches) {
      previews.disconnect()
      return
    }

    document.querySelectorAll('.preview').forEach(preview => previews.observe(preview))
  }

  reducedMotion.addEventListener('change', observePreviews)
  observePreviews()
}
