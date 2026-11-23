
// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });
}


// 2. DYNAMIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 3. RECIPE SEARCH AND MOOD FILTER

const search = document.getElementById("recipeSearch");
const filter = document.getElementById("moodFilter");
const recipeList = document.getElementById("recipeList");

if (search && filter && recipeList) {

    const cards = recipeList.querySelectorAll(".recipe-card");

    const resultCount = document.getElementById("resultCount");
    const noResults = document.getElementById("noResults");

    // Get selected mood from homepage link

    const params = new URLSearchParams(window.location.search);
    const selectedMood = params.get("mood");

    if (selectedMood) {
        filter.value = selectedMood;
    }

    function filterRecipes() {

        const searchText = search.value.toLowerCase().trim();
        const selectedMood = filter.value;

        let count = 0;

        cards.forEach(function(card) {

            const name = card.dataset.name.toLowerCase();
            const mood = card.dataset.mood;

            const matchesName = name.includes(searchText);

            const matchesMood =
                selectedMood === "All" || mood === selectedMood;

            if (matchesName && matchesMood) {

                card.style.display = "";
                count++;

            } else {

                card.style.display = "none";

            }

        });

        resultCount.textContent = count + " recipes found";

        noResults.hidden = count !== 0;

    }

    search.addEventListener("input", filterRecipes);

    filter.addEventListener("change", filterRecipes);

    filterRecipes();

}


// 4. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please fill in all fields.";

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent = "Please enter a valid email.";

            return;

        }

        formMessage.textContent =
            "Thank you, " + name + "! Your message was validated successfully.";

        contactForm.reset();

    });

}
