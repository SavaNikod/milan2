
let balance = 1000;
const spinCost = 250;

let rotation = 0;
let spinning = false;


const prizes = [
    { value: 100, label: "+100 RSD", weight: 15 },
    { value: -50, label: "-50 RSD", weight: 15 },
    { value: 250, label: "+250 RSD", weight: 12 },
    { value: -100, label: "-100 RSD", weight: 12 },
    { value: 500, label: "+500 RSD", weight: 10 },
    { value: -250, label: "-250 RSD", weight: 10 },
    { value: 1000, label: "+1.000 RSD", weight: 8 },
    { value: -500, label: "-500 RSD", weight: 7 },
    { value: 2000, label: "+2.000 RSD", weight: 5 },
    { value: -1000, label: "-1.000 RSD", weight: 3 },
    { value: 5000, label: "+5.000 RSD", weight: 2 },
    { value: 10000, label: "+ 10000 RSD", weight: 1 }
];


const wheel = document.getElementById("wheel");
const labels = document.getElementById("labels");
const button = document.getElementById("spinButton");

// Prikaz nagrada na točku

prizes.forEach((prize, index) => {

    const label = document.createElement("div");
    label.className = "label";

    const span = document.createElement("span");
    span.textContent = prize.label;

    label.style.transform =
        `rotate(${index * 30 + 15}deg)`;

    label.appendChild(span);
    labels.appendChild(label);

});

// Ažuriranje balansa
function updateBalance() {
    document.getElementById("balance").textContent =
        balance.toLocaleString("sr-RS") + " RSD";
}

// Dodavanje rezultata u istoriju
function addHistory(text) {
    const li = document.createElement("li");
    li.textContent = text;

    const historyList =
        document.getElementById("historyList");

    historyList.prepend(li);
}

// Okretanje točka
function spinWheel() {

    if (spinning) return;

    // Provera novca
    if (balance < spinCost) {
        document.getElementById("message").textContent =
            "Nemate dovoljno novca za novi spin!";

        return;
    }

    spinning = true;
    button.disabled = true;

    document.getElementById("result").style.display =
        "none";

    // Naplata spina
    balance -= spinCost;
    updateBalance();

    document.getElementById("message").textContent =
        "Točak se okreće... 🍀";

    // Nasumičan rezultat
    const winningIndex =
        Math.floor(Math.random() * prizes.length);

        const segment = 360 / prizes.length;

    const targetAngle =
        360 - (winningIndex * segment + segment / 2);

    const currentAngle = rotation % 360;

    const difference =
        (targetAngle - currentAngle + 360) % 360;

    rotation += 5 * 360 + difference;

    wheel.style.transform = `rotate(${rotation}deg)`;

    // Prikaz rezultata
    setTimeout(() => {

        const prize = prizes[winningIndex];

        balance += prize.value;

        updateBalance();

        const result = document.getElementById("result");
        const title = document.getElementById("resultTitle");
        const prizeText = document.getElementById("prize");

        result.style.display = "block";

        if (prize.value > 0) {
            title.textContent = "🎉 ČESTITAMO!";
            prizeText.textContent =
                "DOBITAK: +" + prize.value + " RSD";
        }
        else if (prize.value < 0) {
            title.textContent = "😢 IZGUBILI STE!";
            prizeText.textContent =
                "GUBITAK: " + prize.value + " RSD";
        }
        else {
            title.textContent = "🙂 BEZ DOBITKA";
            prizeText.textContent = "0 RSD";
        }

        document.getElementById("message").textContent =
            "Rezultat je dodat na vaš balans!";

        addHistory(
            prize.label +
            " | Balans: " +
            balance.toLocaleString("sr-RS") +
            " RSD"
        );

        spinning = false;
        button.disabled = false;

    }, 5100);
}

// Početni prikaz
updateBalance();
