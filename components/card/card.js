class SiteCard extends HTMLElement {
    connectedCallback () {
        fetch('./components/card/card.html')
        .then(res => res.text())
        .then(html => {
            this.innerHTML = html;
            const price = this.getAttribute('price')
            const cardPrice = this.querySelector('.card__price')
            cardPrice.textContent = (price || 0 ) + ' ₽'
            const productBtn = this.querySelector('.product-btn')
            const num = this.querySelector('.product-btn__number')
            productBtn.addEventListener('click', () => {
                if (!productBtn.classList.contains('product-btn_active')) {
                    productBtn.classList.add('product-btn_active')
                    num.textContent = '1'
                }
            } )
            let plus = this.querySelector('.product-btn__plus')
            plus.addEventListener('click', () => {
                num.textContent = Number(num.textContent) + 1
            })
            let minus = this.querySelector('.product-btn__minus')
            minus.addEventListener('click', (event) => {
                num.textContent = Number(num.textContent) - 1
                if (num.textContent === '0') {
                    productBtn.classList.remove('product-btn_active')
                    event.stopPropagation()
                }
            })
            console.log(productBtn)

            
            this.dispatchEvent(new Event('ready'));
        });
    }
}
customElements.define('site-card', SiteCard);