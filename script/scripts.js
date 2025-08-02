const arrow = document.getElementById('arrow')
const container = document.getElementById('c-message')
const btnShow = document.getElementById('btn-show')

function changeContainerState() {
  container.style.display = 'none'
  btnShow.style.display = 'inline'
}

function showContainer() {
  container.style.display = 'inline'
  btnShow.style.display = 'none'
}
