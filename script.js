function recommend() {
  let soil = document.getElementById("soil").value;
  let result = "";

  if (soil === "loamy") result = "Wheat or Sugarcane";
  if (soil === "clay") result = "Rice or Paddy";
  if (soil === "sandy") result = "Millet or Groundnuts";

  document.getElementById("cropResult").innerText = result;
}

function calculateYield() {
  let area = document.getElementById("area").value;
  let yield = area * 2.5;

  document.getElementById("yieldResult").innerText =
    "Estimated Yield: " + yield + " tons";
}

function calculateProfit() {
  let revenue = document.getElementById("revenue").value;
  let cost = document.getElementById("cost").value;

  let profit = revenue - cost;

  document.getElementById("profitResult").innerText =
    "Estimated Profit: " + profit;
}

function weatherAdvice() {
  let weather = document.getElementById("weather").value.toLowerCase();
  let advice = "";

  if (weather === "rainy") advice = "Good time for planting.";
  else if (weather === "sunny") advice = "Ensure proper irrigation.";
  else advice = "Monitor weather conditions closely.";

  document.getElementById("weatherResult").innerText = advice;
}

function marketPrice() {
  let crop = document.getElementById("cropMarket").value;
  let price = "";

  if (crop === "maize") price = "$200/ton";
  if (crop === "rice") price = "$300/ton";
  if (crop === "wheat") price = "$250/ton";

  document.getElementById("marketResult").innerText = price;
}

function fertilizer() {
  document.getElementById("fertilizerResult").innerText =
    "Use NPK + organic compost for best yield.";
}