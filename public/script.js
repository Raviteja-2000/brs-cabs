document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const pickup = document.getElementById("pickup").value;
  const drop = document.getElementById("drop").value;

  document.getElementById("result").innerHTML =
    "✅ Booking Data Captured<br>" +
    "Name: " + name + "<br>" +
    "Route: " + pickup + " → " + drop;
});
