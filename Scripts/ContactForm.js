// Sends the contact form to Web3Forms in the background and shows the result inline.
// Without JavaScript the form still posts normally and Web3Forms shows its own result page.
(function () {
    var form = document.querySelector("[data-contact-form]");
    if (!form) {
        return;
    }

    var status = form.querySelector(".contact-status");
    var button = form.querySelector(".contact-submit");
    var buttonText = button.textContent;

    function setStatus(message, state) {
        status.textContent = message;
        status.dataset.state = state || "";
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        setStatus("Sending...", "pending");
        button.disabled = true;
        button.textContent = "Sending...";

        var data = Object.fromEntries(new FormData(form));
        data.botcheck = form.elements.botcheck.checked;

        fetch(form.action, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
        })
            .then(function (response) {
                return response.json().then(function (json) {
                    if (!response.ok || !json.success) {
                        throw new Error(json.message || "Request failed");
                    }
                });
            })
            .then(function () {
                form.reset();
                setStatus("Thanks, your message has been sent. I'll get back to you soon.", "success");
            })
            .catch(function () {
                setStatus("Sorry, the message didn't send. Please try again, or reach me on LinkedIn.", "error");
            })
            .finally(function () {
                button.disabled = false;
                button.textContent = buttonText;
            });
    });
})();
