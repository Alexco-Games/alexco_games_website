document.querySelectorAll('.copyright').forEach((element) =>
    element.innerHTML = "Alexco Games © " + new Date().getFullYear())


// carousel code (js, css): https://stackoverflow.com/a/75597468
class Carousel {
    constructor(element) {
        this.carousel_navigation = element.appendChild(document.createElement("nav"));
        this.carousel_navigation.classList.add('carousel-navigation');
        this.dots = undefined;
        // Retrieve every elements needed by the carousel (arrows, dots, ...)
        this.content = element.querySelector(".carousel-content");
        this.arrowLeft = element.querySelector(".carousel-arrow-left");
        this.arrowRight = element.querySelector(".carousel-arrow-right");
        // The index of the current active element of the carousel
        this.activeElement = 0;
    }

    // This function will make the element at index n visible in the carousel
    activateElement(n) {
        if (n < 0 || n >= this.content.length)
            return;

        this.activeElement = n;
        // Scroll the content to bring the element into view
        // .offsetLeft is the distance between the left of the element and the left border of the window
        // .scrollTo(x, y) scroll the element at x, y offset
        this.content.scrollTo(this.content.children[n].offsetLeft - this.content.offsetLeft, 0);
        // Activate the corresponding dot
        for (let i = 0; i < this.dots.length; i++)
            // .classList is the list of classes on the HTML element
            // .toggle(classes, force) is used to add or remove the given classes according to the boolean
            this.dots[i].classList.toggle("carousel-dot-active", this.activeElement === i);

        // Verify the left and right arrow to disable them if necessary
        // No longer needed because we want to be able to cycle through the carousel entries
        //this.arrowLeft.classList.toggle("carousel-arrow-disabled", this.activeElement === 0);
        //this.arrowRight.classList.toggle("carousel-arrow-disabled", this.activeElement === this.dots.length - 1);
    }

    create_dots() {
        const dot_count = this.content.children.length - getComputedStyle(document.documentElement).getPropertyValue('--carousel-elem');

        const el = document.createElement("div");
        el.classList.add("carousel-dot-active", "carousel-dot");
        this.carousel_navigation.appendChild(el);



        for (let i = 0; i < dot_count; i++) {
            const el = document.createElement("div");
            el.classList.add("carousel-dot");
            this.carousel_navigation.appendChild(el);
        }
        this.dots = this.carousel_navigation.children;
    }
    // This function will register and required event listeners
    addEventListeners() {
        this.create_dots();

        for (let i = 0; i < this.dots.length; i++)
            this.dots[i].addEventListener("click", () => this.activateElement(i));

        this.arrowLeft.addEventListener("click", () => this.activateElement((this.activeElement === 0 ? this.dots.length : this.activeElement) - 1)); // If we are on the first element and we go left, then we activate the last one
        this.arrowRight.addEventListener("click", () => this.activateElement(this.activeElement === this.dots.length - 1 ? 0 : this.activeElement + 1)); // If we are on the last element and we go right, then we activate the first one
    }
}

// Initialize the carousel for every HTML element with class "carousel"
const carousels = document.getElementsByClassName("carousel");
for (const carousel of carousels)
    new Carousel(carousel).addEventListeners();