const params = new URLSearchParams(window.location.search);
const message = document.querySelector("#form-message");
const details = document.querySelector("#form-details");

const hasFormData = ["name", "plant", "topic", "question"]
    .some((key) => params.has(key));

if (!hasFormData) {
    message.textContent =
        "No form details were provided. Return to the homepage to enter your question.";
} else {
    document.querySelector("#result-name").textContent =
        params.get("name") || "";
    document.querySelector("#result-plant").textContent =
        params.get("plant") || "";
    document.querySelector("#result-topic").textContent =
        params.get("topic") || "";
    document.querySelector("#result-question").textContent =
        params.get("question") || "";

    details.hidden = false;
    message.textContent = "Here are the details you entered.";
}