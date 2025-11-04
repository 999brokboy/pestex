class SiteHeader extends HTMLElement {
    connectedCallback () {
        fetch('./components/header/header.html')
        .then(res => res.text())
        .then(html => {
            this.innerHTML = html;
            this.dispatchEvent(new Event('ready'));
        });
    }
}
customElements.define('site-header', SiteHeader);
