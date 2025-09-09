const animados = document.querySelectorAll('.animado')

const mostrarElementos = () => {
  const altura = window.innerHeight
  animados.forEach(el => {
    const distancia = el.getBoundingClientRect().top
    if (distancia < altura - 100) {
      el.classList.add('visible')
    }
  })
}

window.addEventListener('scroll', mostrarElementos)
window.addEventListener('load', mostrarElementos)
