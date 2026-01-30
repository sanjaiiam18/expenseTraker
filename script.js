
let total = 0;

function addExpense() {
  const name = document.getElementById("name").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  if (name === "" || amount <= 0) {
    alert("Enter valid details");
    return;
  }

  const li = document.createElement("li");
  li.className = "bg-slate-700 p-2 rounded flex justify-between items-center";


  const span = document.createElement("span");
  span.textContent = `${name} (${category}) - ₹${amount}`;
  const btn= document.createElement("button");
  btn.textContent ="Delete";
  btn.className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-2 rounded";
  btn.onclick = () => removeExpense(btn,amount)
li.appendChild(span);
li.appendChild(btn);
  document.getElementById("list").appendChild(li);

  total += amount;
  updateTotal();

  document.getElementById("name").value = "";
  document.getElementById("amount").value = "";
}

function removeExpense(btn, amount) {
  btn.parentElement.remove();
  total -= amount;
  updateTotal();
}

function updateTotal() {
  document.getElementById("total").textContent = total;
}
