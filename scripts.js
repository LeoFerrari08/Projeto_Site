let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicator')
let dots = indicator.querySelectorAll('ul li')


let active = 0
let firstPosition = 0
let lastPosition = items.length - 1


prevButton.onclick = () =>{
    let lastused = container.querySelector('.list .item.active')
    lastused.classList.remove('active')

    //Se active for maior que a ultima posicao entao retoner a zero, se nao adicione mais um//
    active = active + 1 > lastPosition ? 0 : active + 1
    items[active].classList.add('active')

    let dotsUsed = indicator.querySelector('.ul li.active')
    dotsUsed.classList.remove('active')
    dots[active].classList.add('active')

}

nextButton.onclick = () =>{
    let lastused = container.querySelector('.list .item.active')
    lastused.classList.remove('active')

    //Como o active n pode zerar ele tem que fazer a verificacao 
    active = active - 1 < firstPosition ? lastPosition : active - 1
    items[active].classList.add('active')

}