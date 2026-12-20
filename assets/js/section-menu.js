const sectionMenu = document.querySelector('.section-menu')

sectionMenu.addEventListener('click', event => {
  if (event.target.closest('a')) sectionMenu.open = false
})

sectionMenu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sectionMenu.open) {
    sectionMenu.open = false
    sectionMenu.querySelector('summary').focus()
  }
})

sectionMenu.addEventListener('toggle', () => {
  if (sectionMenu.open) sectionMenu.scrollIntoView({ block: 'nearest' })
})
