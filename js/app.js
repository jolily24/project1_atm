function withdrawCash() {
    const rawAmount = document.getElementById("cash").value;
    const amount = Number(rawAmount);
    if (rawAmount.trim() === "" || !Number.isFinite(amount) || amount < 0 || amount > 10000) {
        alert("Please enter a valid amount.");
        return;
    }
    localStorage.setItem("amount", String(amount));
    window.location.href = "index1.html";
}
