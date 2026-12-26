document.addEventListener("DOMContentLoaded", function () {
    const storedAmount = localStorage.getItem("amount");
    const amount = Number(storedAmount);

    if (storedAmount === null || !Number.isFinite(amount) || amount < 0) {
        alert("Please enter a valid amount.");
        window.location.href = "index.html";
        return;
    }

    let remainingCents = Math.round(amount * 100);
    const bills = [
        { id: "$100", value: 10000 },
        { id: "$50", value: 5000 },
        { id: "$20", value: 2000 },
        { id: "$10", value: 1000 },
        { id: "$5", value: 500 },
        { id: "$2", value: 200 },
        { id: "$1", value: 100 }
    ];

    bills.forEach(function (bill) {
        const count = Math.floor(remainingCents / bill.value);
        document.getElementById(bill.id).value = String(count);
        remainingCents %= bill.value;
    });
});
