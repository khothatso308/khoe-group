```javascript
// ==========================================
// KHOÉ GROUP WEBSITE INTERACTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // EMAILJS INITIALISATION
    // ==========================================

    if (typeof emailjs !== "undefined") {
        emailjs.init({
            publicKey: "5VWEwpoxPiLDeXyT3"
        });
    }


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


        function getSelectedValue(name) {

            const selected = studioForm.querySelector(
                `[name="${name}"]:checked`
            );

            return selected ? selected.value : "Not selected";

        }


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


            if (preview && fontChoice) {

                preview.style.setProperty(
                    "--preview-heading",
                    `"${fontChoice.dataset.heading}", Georgia, serif`
                );

            }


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


            const selectedFeatures = Array.from(

                studioForm.querySelectorAll(
                    '[name="features"]:checked'
                )

            ).map(function (item) {

                return item.value;

            });


            const notes =
                studioForm.elements.notes.value.trim() || "No additional notes";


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

                const brief = createDesignBrief();

                localStorage.setItem("khoeDesignBrief", brief);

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

            projectIdea.value = savedBrief;

            localStorage.removeItem("khoeDesignBrief");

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
    // START A PROJECT - EMAILJS ENQUIRY SYSTEM
    // ==========================================

    const projectForm = document.getElementById("projectForm");

    if (projectForm) {

        projectForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!projectForm.reportValidity()) {
                return;
            }

            if (typeof emailjs === "undefined") {

                alert("The email service is currently unavailable. Please try again later.");

                return;

            }


            const formData = new FormData(projectForm);


            // COLLECT CUSTOMER INFORMATION

            const templateParams = {

                name: formData.get("name"),

                business: formData.get("business"),

                email: formData.get("email"),

                phone: formData.get("phone"),

                service: formData.get("service"),

                existing: formData.get("existing"),

                budget: formData.get("budget") || "Not specified",

                message: formData.get("message")

            };


            // PREVENT MULTIPLE SUBMISSIONS

            const submitButton = projectForm.querySelector(
                'button[type="submit"], input[type="submit"]'
            );

            const originalButtonText = submitButton
                ? submitButton.textContent
                : "";

            if (submitButton) {

                submitButton.disabled = true;

                submitButton.textContent = "SENDING...";

            }


            try {

                // SEND ENQUIRY TO KHOÉ GROUP

                await emailjs.send(
                    "service_zbxnmx",
                    "template_562st79",
                    templateParams
                );


                // SEND AUTOMATIC CONFIRMATION TO CUSTOMER

                await emailjs.send(
                    "service_zbxnmx",
                    "template_a87i8q3",
                    templateParams
                );


                // DISPLAY SUCCESS MESSAGE

                const success = document.getElementById("formSuccess");

                if (success) {

                    success.textContent =
                        "Thank you for contacting KHOÉ GROUP! Your enquiry has been received. We will get back to you as soon as possible.";

                    success.classList.add("show");

                } else {

                    alert(
                        "Thank you! Your enquiry has been sent successfully."
                    );

                }


                // CLEAR FORM AFTER SUCCESSFUL SUBMISSION

                projectForm.reset();


            } catch (error) {

                console.error("EmailJS Error:", error);

                alert(
                    "Sorry, we could not send your enquiry. Please try again or contact us directly at info.khoegroup@gmail.com."
                );

            } finally {

                // RESTORE SUBMIT BUTTON

                if (submitButton) {

                    submitButton.disabled = false;

                    submitButton.textContent = originalButtonText;

                }

            }

        });

    }

});
```
