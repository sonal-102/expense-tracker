let expname = document.getElementById("ExpenseName");
let amount = document.getElementById("amount");
let expenses = document.getElementById("expenses");
let totalexpElement = document.getElementById("totalexp");
let expenseform = document.getElementById("expenseform");

let totalexp = 0;


let arr = JSON.parse(localStorage.getItem("expenses")) || [];


arr.forEach((expense) => {
    updateUI(expense);
});

updatetotal();


expenseform.addEventListener("submit", (e) => {

    e.preventDefault();

    let expenseNameValue = expname.value.trim();
    let expenseAmountValue = parseFloat(amount.value);

    if (expenseNameValue !== "" && !isNaN(expenseAmountValue) && expenseAmountValue > 0) {

        let newexpense = {
            id: Date.now(),
            name: expenseNameValue,
            expenseamount: expenseAmountValue
        };

        arr.push(newexpense);

        updateUI(newexpense);
        updatetotal();

        expname.value = "";
        amount.value = "";
    }

});


function updateUI(expense) {

    let exp = document.createElement("div");
    exp.classList.add("exp");

    let title = document.createElement("h5");
    title.textContent = `${expense.name}`;

    let amt = document.createElement("p");
    amt.textContent = `$${expense.expenseamount.toFixed(2)}`;

    let removebtn = document.createElement("button");
    removebtn.textContent = "Remove";
    removebtn.classList.add("removebtn");


    removebtn.addEventListener("click", () => {

        arr = arr.filter((item) => item.id !== expense.id);

        exp.remove();

        updatetotal();

    });

    exp.appendChild(title);
    exp.appendChild(amt);
    exp.appendChild(removebtn);

    expenses.appendChild(exp);

}

function updatetotal() {

    totalexp = 0;

    arr.forEach((expense) => {
        totalexp += expense.expenseamount;
    });

    totalexpElement.textContent = `$${totalexp.toFixed(2)}`;

    savetolocal();

}

function savetolocal() {
    localStorage.setItem("expenses", JSON.stringify(arr));
}

