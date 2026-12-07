function addCss(fileName) {

    var head = document.head;
    var link = document.createElement("link");

    link.type = "text/css";
    link.rel = "stylesheet";
    link.href = fileName;

    head.appendChild(link);
}
function addCopyrightYear() {
    document.querySelectorAll('.copyright').forEach((element) =>
        element.innerHTML = "Alexco Games © " + new Date().getFullYear())
}
function addHeaderAndFooter() {

    const header = document.createElement("header");
    header.innerHTML = `
    <a class = "h_img_link" href="/">
        <img src="/images/full_logo.svg" ></img>
    </a>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
`;

    document.body.insertBefore(header, document.body.firstChild);



    const footer = document.createElement("footer");
    footer.innerHTML = `
    <p class="copyright"> @ Copyright Alexco Games </p>
    <nav>
      <ul>
        <li> <a target="_blank" rel="noopener noreferrer" href="mailto:contact@alexcogames.com"><img class="invert"
              src="/images/external_sites/email_icon.svg" alt="Email icon" /></a></li>
        <li> <a href="https://store.steampowered.com/curator/45637469">
            <img src="/images/external_sites/Steam_icon_logo.svg" alt="Steam logo" /></a></li>
      </ul>
    </nav>`

    document.addEventListener("DOMContentLoaded", () => {
        document.body.appendChild(footer);

        addCopyrightYear()
    });


}


addCss('/global/global.css');
addHeaderAndFooter()