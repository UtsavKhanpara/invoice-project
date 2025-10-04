document.addEventListener("DOMContentLoaded", function () {
  const addItemBtn = document.getElementById("addItem");
  const invoiceBody = document.getElementById("invoiceBody");
  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const netAmountEl = document.getElementById("netAmount");
  const resetBtn = document.getElementById("resetBtn");

  // Function to calculate totals
  function calculateTotals() {
    let subtotal = 0;
    document.querySelectorAll("#invoiceBody tr").forEach((row) => {
      const qty = parseFloat(row.querySelector(".qty").value) || 0;
      const rate = parseFloat(row.querySelector(".rate").value) || 0;
      const discount = parseFloat(row.querySelector(".discount").value) || 0;

      let amount = qty * rate;
      let discountValue = (amount * discount) / 100;
      amount -= discountValue;

      if (amount < 0) amount = 0;

      row.querySelector(".amount").textContent = amount.toFixed(2);
      subtotal += amount;
    });

    let tax = subtotal * 0.05; // 5% GST
    let netAmount = subtotal + tax;

    subtotalEl.textContent = subtotal.toFixed(2);
    taxEl.textContent = tax.toFixed(2);
    netAmountEl.textContent = netAmount.toFixed(2);
  }

  // Add event listener to calculate on input change
  document.addEventListener("input", function (e) {
    if (
      e.target.classList.contains("qty") ||
      e.target.classList.contains("rate") ||
      e.target.classList.contains("discount")
    ) {
      calculateTotals();
    }
  });

  // Add new item row
  addItemBtn.addEventListener("click", function () {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><input type="text" class="itemName" placeholder="Item Name"></td>
      <td><input type="number" class="qty" min="1" value="1"></td>
      <td><input type="number" class="rate" min="1" value="0"></td>
      <td><input type="number" class="discount" min="0" max="100" value="0"></td>
      <td class="amount">0</td>
      <td><button class="removeBtn">X</button></td>
    `;
    invoiceBody.appendChild(row);
  });

  // Remove item row
  invoiceBody.addEventListener("click", function (e) {
    if (e.target.classList.contains("removeBtn")) {
      e.target.closest("tr").remove();
      calculateTotals();
    }
  });

  // Reset button
  resetBtn.addEventListener("click", function () {
    invoiceBody.innerHTML = `
      <tr>
        <td><input type="text" class="itemName" placeholder="Item Name"></td>
        <td><input type="number" class="qty" min="1" value="1"></td>
        <td><input type="number" class="rate" min="1" value="0"></td>
        <td><input type="number" class="discount" min="0" max="100" value="0"></td>
        <td class="amount">0</td>
        <td><button class="removeBtn">X</button></td>
      </tr>
    `;
    subtotalEl.textContent = "0";
    taxEl.textContent = "0";
    netAmountEl.textContent = "0";
  });

  calculateTotals();
});
