// let busPrice;
// let totalPrice = 0;
// let siteCards = document.querySelectorAll('site-card')
// const header = document.getElementById('site-header')
// header.addEventListener('ready', () => {
//     let busket = document.getElementById('busket')
//     busPrice = busket.querySelector('.support-btn__description')
//     console.log(busPrice.textContent)
// })
// siteCards[siteCards.length - 1].addEventListener('ready', ()=>{
//     let cards = document.querySelectorAll('.card')
//     let cardsArray = Array.from(cards)
//     cardsArray.forEach(element => {
//        let btn = element.querySelector('.product-btn')
//        let price = element.querySelector('.card__price')
//        btn.addEventListener('click', ()=>{
//         totalPrice += Number(price.textContent.slice(0, -2))
//         busPrice.textContent = totalPrice + ' ₽'
//         console.log(totalPrice)
//        })
//         console.log(btn)
//     });
// })
