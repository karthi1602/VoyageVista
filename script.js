console.log("VoyageVista Packages site loaded!");

// Filter Logic
document.addEventListener("DOMContentLoaded", () => {
  const filterPlace = document.getElementById("filter-place");
  const filterDays = document.getElementById("filter-days");
  const filterPrice = document.getElementById("filter-price");
  const tours = document.querySelectorAll(".card");

  function applyFilters() {
    const placeValue = filterPlace.value.toLowerCase();
    const daysValue = filterDays.value.toLowerCase();
    const priceValue = filterPrice.value.toLowerCase();

    tours.forEach(tour => {
      const place = tour.dataset.place.toLowerCase();
      const days = tour.dataset.days.toLowerCase();
      const price = parseInt(tour.dataset.price);

      let visible = true;

      if (placeValue !== "all" && place !== placeValue) visible = false;
      if (daysValue !== "all" && days !== daysValue) visible = false;

      if (priceValue !== "all") {
        if (priceValue === "low" && price >= 16000) visible = false;
        if (priceValue === "medium" && (price < 16000 || price > 18000)) visible = false;
        if (priceValue === "high" && price <= 18000) visible = false;
      }

      tour.style.display = visible ? "block" : "none";
    });
  }

  [filterPlace, filterDays, filterPrice].forEach(select =>
    select.addEventListener("change", applyFilters)
  );
});
