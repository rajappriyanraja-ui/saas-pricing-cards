(() => {
  const monthlyBtn = document.getElementById("monthlyBtn");
  const yearlyBtn = document.getElementById("yearlyBtn");
  const prices = document.querySelectorAll(".price");
  const proBilled = document.getElementById("proBilled");
  const teamBilled = document.getElementById("teamBilled");

  function setBilling(period) {
    const yearly = period === "yearly";
    monthlyBtn.classList.toggle("active", !yearly);
    yearlyBtn.classList.toggle("active", yearly);
    monthlyBtn.setAttribute("aria-pressed", String(!yearly));
    yearlyBtn.setAttribute("aria-pressed", String(yearly));

    prices.forEach((price) => {
      price.classList.add("changing");
      window.setTimeout(() => {
        price.textContent = yearly ? price.dataset.yearly : price.dataset.monthly;
        price.classList.remove("changing");
      }, 140);
    });
    proBilled.textContent = yearly ? "Billed annually · $180 per year" : "Billed monthly";
    teamBilled.textContent = yearly ? "Per team · $468 billed annually" : "Per team, billed monthly";
  }

  monthlyBtn.addEventListener("click", () => setBilling("monthly"));
  yearlyBtn.addEventListener("click", () => setBilling("yearly"));
})();