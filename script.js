let total = 0;

function addExpense() {
    const desc = document.getElementById("desc").value;
    const amount = parseFloat(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (desc === "" || isNaN(amount)) {
        alert("Please enter valid details");
        return;
    }

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <span>${desc} - ₹${amount}</span>
        <button onclick="deleteExpense(this, ${amount})">X</button>
    `;

    if (category === "To Pay") {
        document.getElementById("toPayList").appendChild(card);
    } else {
        document.getElementById("paidList").appendChild(card);
    }

    total += amount;
    document.getElementById("totalAmount").innerText = total;

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
}

function deleteExpense(button, amount) {
    button.parentElement.remove();
    total -= amount;
    document.getElementById("totalAmount").innerText = total;
}
