class PopularCards extends HTMLElement {
    connectedCallback () {
        fetch('./components/popular-cards/popular-cards.html')
        .then(res => res.text())
        .then(html => {
            this.innerHTML = html;
            this.dispatchEvent(new Event('ready'));
        });
    }
}
customElements.define('popular-cards', PopularCards);
