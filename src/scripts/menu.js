const menu = document.getElementById('Menu');
const menuButton = document.getElementById('menuButton');
const links = document.querySelectorAll('.links');

menuButton.addEventListener('click',()=>{
    menu.classList.toggle('activoMenu')
    console.log('Boton clicado')
})

links.forEach(link=>{
    link.addEventListener('click',()=>{
        menu?.classList.remove('activoMenu');
    })
})