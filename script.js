let map, directionsService, directionsRenderer;

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 7,
    center: { lat: 20.5937, lng: 78.9629 } // India
  });

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer();
  directionsRenderer.setMap(map);
}

function calculateRoute() {
  const start = document.getElementById("start").value;
  const end = document.getElementById("end").value;

  const request = {
    origin: start,
    destination: end,
    travelMode: "DRIVING"
  };

  directionsService.route(request, function (result, status) {
    if (status === "OK") {
      directionsRenderer.setDirections(result);

      const distance =
        result.routes[0].legs[0].distance.value / 1000; // km

      generateImpactReport(distance);
    }
  });
}

function generateImpactReport(distance) {
  // Approx CO2 values (kg/km)
  const carCO2 = distance * 0.21;
  const busCO2 = distance * 0.08;
  const bikeCO2 = 0;

  const saved = carCO2 - busCO2;

  document.getElementById("impactText").innerHTML =
    `🚗 Car CO₂: ${carCO2.toFixed(2)} kg<br>
     🚌 Bus CO₂: ${busCO2.toFixed(2)} kg<br>
     🚴 Bike CO₂: 0 kg<br><br>
     🌱 You saved <b>${saved.toFixed(2)} kg CO₂</b> by choosing public transport!<br>
     💡 That's enough energy to power a light bulb for a week!`;
}

window.onload = initMap;