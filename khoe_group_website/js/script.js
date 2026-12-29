// ==========================================
// KHOÉ GROUP WEBSITE INTERACTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // UPDATE FOOTER YEAR
    // ==========================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.textContent = isOpen ? "×" : "☰";

        });

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");

                menuButton.textContent = "☰";

            });

        });

    }


    // ==========================================
    // SCROLL REVEAL ANIMATIONS
    // ==========================================

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries, currentObserver) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    currentObserver.unobserve(entry.target);

                }

            });

        }, { threshold: 0.12 });

        revealItems.forEach(function (item) {

            observer.observe(item);

        });

    } else {

        revealItems.forEach(function (item) {

            item.classList.add("visible");

        });

    }


    // ==========================================
    // DESIGN STUDIO - LIVE WEBSITE PREVIEW
    // ==========================================

    const studioForm = document.getElementById("designStudioForm");

    if (studioForm) {

        const preview = document.getElementById("studioPreview");

        const previewBrand = document.getElementById("previewBrand");

        const previewHeading = document.getElementById("previewHeading");

        const previewDescription = document.getElementById("previewDescription");

        const previewKicker = document.getElementById("previewKicker");


        // GET SELECTED RADIO BUTTON VALUE

        function getSelectedValue(name) {

            const selected = studioForm.querySelector(
                `[name="${name}"]:checked`
            );

            return selected ? selected.value : "Not selected";

        }


        // UPDATE LIVE PREVIEW

        function updatePreview() {

            const businessName =
                studioForm.elements.business.value.trim() || "YOUR BRAND";

            const description =
                studioForm.elements.description.value.trim();

            const palette =
                studioForm.querySelector('[name="palette"]:checked');

            const fontChoice =
                studioForm.querySelector('[name="fonts"]:checked');


            if (previewBrand) {
                previewBrand.textContent = businessName.toUpperCase();
            }

            if (previewHeading) {
                previewHeading.innerHTML =
                    "A beautiful<br>digital beginning.";
            }

            if (previewDescription) {

                previewDescription.textContent = description ||
                    "A thoughtful online space created to tell your story and connect with the people who matter.";

            }

            if (previewKicker) {

                previewKicker.textContent =
                    getSelectedValue("aesthetic").toUpperCase();

            }


            // UPDATE HEADING FONT

            if (preview && fontChoice) {

                preview.style.setProperty(
                    "--preview-heading",
                    `"${fontChoice.dataset.heading}", Georgia, serif`
                );

            }


            // UPDATE COLOURS

            if (preview && palette) {

                preview.style.setProperty(
                    "--preview-bg",
                    palette.dataset.bg
                );

                preview.style.setProperty(
                    "--preview-text",
                    palette.dataset.text
                );

                preview.style.setProperty(
                    "--preview-accent",
                    palette.dataset.accent
                );

                preview.style.setProperty(
                    "--preview-card",
                    palette.dataset.card
                );

            }

        }


        // UPDATE PREVIEW WHEN CUSTOMER MAKES CHANGES

        studioForm.addEventListener("input", updatePreview);

        studioForm.addEventListener("change", updatePreview);

        updatePreview();


        // ==========================================
        // CREATE DESIGN BRIEF
        // ==========================================

        function createDesignBrief() {

            const business =
                studioForm.elements.business.value.trim() || "Not provided";

            const description =
                studioForm.elements.description.value.trim() || "Not provided";

            const aesthetic =
                getSelectedValue("aesthetic");

            const palette =
                getSelectedValue("palette");

            const fonts =
                getSelectedValue("fonts");


            // COLLECT ALL SELECTED WEBSITE FEATURES

            const selectedFeatures = Array.from(

                studioForm.querySelectorAll(
                    '[name="features"]:checked'
                )

            ).map(function (item) {

                return item.value;

            });


            const notes =
                studioForm.elements.notes.value.trim() || "No additional notes";


            // BUILD THE COMPLETE BRIEF

            const brief = [

                "KHOÉ GROUP - WEBSITE DESIGN BRIEF",

                "====================================",

                "",

                "BUSINESS DETAILS",

                "Business / Brand Name: " + business,

                "Business Description: " + description,

                "",

                "WEBSITE DESIGN PREFERENCES",

                "Preferred Website Aesthetic: " + aesthetic,

                "Preferred Colour Palette: " + palette,

                "Preferred Typography: " + fonts,

                "",

                "WEBSITE PAGES AND FEATURES",

                selectedFeatures.length > 0
                    ? selectedFeatures.join(", ")
                    : "No features selected",

                "",

                "ADDITIONAL NOTES",

                notes,

                "",

                "These selections represent my initial website design preferences."

            ].join("\n");


            return brief;

        }


        // ==========================================
        // SEND DESIGN BRIEF TO ORDER PAGE
        // ==========================================

        const sendBriefButton =
            document.getElementById("sendDesignBriefBtn");

        if (sendBriefButton) {

            sendBriefButton.addEventListener("click", function () {

                // CREATE THE BRIEF

                const brief = createDesignBrief();


                // SAVE BRIEF TEMPORARILY

                localStorage.setItem("khoeDesignBrief", brief);


                // REDIRECT TO START A PROJECT PAGE

                window.location.href = "order.html#projectIdea";

            });

        }

    }


    // ==========================================
    // RECEIVE DESIGN BRIEF ON ORDER PAGE
    // ==========================================

    const projectIdea = document.getElementById("projectIdea");

    if (projectIdea) {

        const savedBrief = localStorage.getItem("khoeDesignBrief");

        if (savedBrief) {

            // AUTOMATICALLY INSERT THE DESIGN BRIEF

            projectIdea.value = savedBrief;


            // REMOVE SAVED BRIEF AFTER TRANSFER

            localStorage.removeItem("khoeDesignBrief");


            // SCROLL TO THE FILLED TEXTAREA

            setTimeout(function () {

                projectIdea.scrollIntoView({

                    behavior: "smooth",

                    block: "center"

                });

                projectIdea.focus();

            }, 300);

        }

    }


    // ==========================================
    // START A PROJECT - EMAIL ENQUIRY
    // ==========================================

    const projectForm = document.getElementById("projectForm");

    if (projectForm) {

        projectForm.addEventListener("submit", function (event) {

            event.preventDefault();


            // CHECK REQUIRED FIELDS

            if (!projectForm.reportValidity()) {

                return;

            }


            const formData = new FormData(projectForm);


            // COLLECT ALL CUSTOMER INFORMATION

            const details = [

                "KHOÉ GROUP WEBSITE PROJECT ENQUIRY",

                "====================================",

                "",

                "CUSTOMER DETAILS",

                "Full Name: " + formData.get("name"),

                "Business Name: " + formData.get("business"),

                "Email Address: " + formData.get("email"),

                "Phone Number: " + formData.get("phone"),

                "",

                "PROJECT INFORMATION",

                "Service Required: " + formData.get("service"),

                "Existing Website: " + formData.get("existing"),

                "Estimated Budget: " +
                    (formData.get("budget") || "Not specified"),

                "",

                "BUSINESS AND WEBSITE BRIEF",

                formData.get("message")

            ].join("\n");


            // BUSINESS EMAIL ADDRESS

            const businessEmail = "info.khoegroup@gmail.com";


            // PREPARE EMAIL

            const subject = "New KHOÉ GROUP Project Enquiry";

            const mailto =

                "mailto:" + businessEmail +

                "?subject=" + encodeURIComponent(subject) +

                "&body=" + encodeURIComponent(details);


            // DISPLAY SUCCESS MESSAGE

            const success = document.getElementById("formSuccess");

            if (success) {

                success.classList.add("show");

            }


            // OPEN CUSTOMER EMAIL APPLICATION

            window.location.href = mailto;

        });

    }

});