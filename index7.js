 const pages = document.getElementById("pages");
  const design = document.getElementById("design");
  const addons = document.querySelectorAll(".addon");
  const total = document.getElementById("total");

  function calculate() {
    let pageCount = +pages.value || 1;
    let designPrice = +design.value;
    let totalPrice = pageCount * designPrice;

    addons.forEach(addon => {
      if (addon.checked) {
        totalPrice += +addon.value;
      }
    });

    total.textContent = totalPrice;
  }

  pages.addEventListener("input", calculate);
  design.addEventListener("change", calculate);
  addons.forEach(addon => addon.addEventListener("change", calculate));

  calculate();