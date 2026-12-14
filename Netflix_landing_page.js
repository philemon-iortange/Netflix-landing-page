const emailForms = document.querySelectorAll(".email-form");

emailForms.forEach(function(form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const emailInput = form.querySelector("input");

        const email = emailInput.value;

        alert("Thank you! Your email is: " + email);

    });

});
const trendingContainer = document.querySelector(".trending-container");

const nextButton = document.querySelector("#next-button");
const prevButton = document.querySelector("#prev-button");

function updateButtons() {

    prevButton.disabled = trendingContainer.scrollLeft <= 1;

    nextButton.disabled =
        trendingContainer.scrollLeft + trendingContainer.clientWidth >=
        trendingContainer.scrollWidth - 1;

}

nextButton.addEventListener("click", function() {

    trendingContainer.scrollBy({
        left: 600,
        behavior: "smooth"
    });

});

prevButton.addEventListener("click", function() {

    trendingContainer.scrollBy({
        left: -600,
        behavior: "smooth"
    });

});

trendingContainer.addEventListener("scroll", updateButtons);

window.addEventListener("resize", updateButtons);

updateButtons();

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {

    item.addEventListener("toggle", function() {

        if (item.open) {

            faqItems.forEach(function(otherItem) {

                if (otherItem !== item) {
                    otherItem.open = false;
                }

            });

        }

    });

});
const languageSelectors = document.querySelectorAll(".language, .footer-language");

languageSelectors.forEach(function(selector) {

    selector.addEventListener("change", function() {

        const selectedLanguage = selector.value;

        languageSelectors.forEach(function(otherSelector) {
            otherSelector.value = selectedLanguage;
        });

        console.log("Selected language:", selectedLanguage);

    });

});