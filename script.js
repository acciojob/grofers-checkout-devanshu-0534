const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
  const prices = document.querySelectorAll(".price");
  let totalSum = 0;

  prices.forEach(price => {
    totalSum += Number(price.innerText);
  });

  const table = document.querySelector("table");
  const row = document.createElement("tr");
  const cell = document.createElement("td");

  cell.colSpan = 2;
  cell.innerText = `Total Price: Rs ${totalSum}`;

  row.appendChild(cell);
  table.appendChild(row); 
};

getSumBtn.addEventListener("click", getSum);

