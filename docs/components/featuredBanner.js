class FeaturedBanner extends HTMLElement {
  connectedCallback() {
    const background = this.getAttribute("background");
    const heading = this.getAttribute("heading");
    const link = this.getAttribute("link");

    this.innerHTML = `

      <style>
         .featuredBanner {
            background-image: url("${background}");
            display:flex;
            flex-direction:column;
            height:100%;
            justify-content:center;
            width:90dvw;
         }

         .featuredBanner h2 {
            font-size:2em;
            text-decoration:none;
         }

         a {
            text-decoration:none;
         }

      </style>
      <a href="${link}" class="featuredBanner" target="_blank">
         <h2>Featured: ${heading}</h2>
      </a>
      
    `;
  }
}

customElements.define("featured-banner", FeaturedBanner);
