class VideoThumbnail extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute("title");
    const source = this.getAttribute("source");
    const description = this.getAttribute("description");
    this.innerHTML = `
      <style>
      .card h3 {
         color: var(--primaryTextColor);
         text-align: center;
         font-family: var(--primaryFont), serif;
         font-size: var(--h3FontSize);
       }
       
       /* Styles card descriptions */
       .card p {
         color: var(--primaryTextColor);
         font-family: var(--primaryFont), sans-serif;
         text-overflow: ellipsis;
         overflow: hidden;
         max-width: 560px;
         white-space: nowrap !important;
         font-size: var(--pFontSize);
       }

       .card {
         padding:10px;
       }
       
       /* Styles the card iframes */
       .card iframe,
       img {
         width: 560px;
         height: 315px;
         border-radius: 10px;
       }
      </style>
         <div class="card">
            <iframe
               width="560"
               height="315"
               src="${source}"
               title="YouTube video player"
               frameborder="0"
               allow="
                  accelerometer;
                  autoplay;
                  clipboard-write;
                  encrypted-media;
                  gyroscope;
                  picture-in-picture;
                  web-share;
               "
               referrerpolicy="strict-origin-when-cross-origin"
               allowfullscreen>
              </iframe>
              <h3>${title}</h3>
              <p>${description}</p>
         </div>
    `;

    const videoThumbnailStructure = "<p>Hello!</p>";
  }
}

customElements.define("video-thumbnail", VideoThumbnail);
