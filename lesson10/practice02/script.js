const form = document.querySelector("#reservation-form");
const customerNameInput = document.querySelector("#customer-name");
const movieInput = document.querySelector("#movie");
const quantityInput = document.querySelector("#quantity");
const errorMessage = document.querySelector("#error-message");

form.addEventListener("submit", reserveTicket);

function reserveTicket(event) {
    event.preventDefault();

    errorMessage.textContent = "";

    const customerName = customerNameInput.value.trim();
    const movie = movieInput.value;
    const quantity = Number(quantityInput.value);

    if (customerName === "") {
        errorMessage.textContent = "予約者名を入力してください。";
        return;
    }

    if (customerName.length > 15) {
        errorMessage.textContent = "予約者名は15文字以内で入力してください。";
        return;
    }

    if (movie === "") {
        errorMessage.textContent = "作品を選択してください。";
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
        errorMessage.textContent = "チケット枚数は1～5の整数で入力してください。";
        return;
    }

    console.log(`予約者名：${customerName}`);
    console.log(`作品：${movie}`);
    console.log(`チケット枚数：${quantity}枚`);
}