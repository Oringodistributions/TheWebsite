(() => {
  const gate = document.getElementById("alcohol-age-gate");
  const confirmation = document.getElementById("alcohol-age-confirm");
  const heading = document.getElementById("alcohol-title");
  const products = document.getElementById("alcohol-products");
  const range = document.getElementById("alcohol-range");
  const sessionKey = "oringo-alcohol-age-confirmed";

  function showAlcoholProducts() {
    range.replaceChildren(products.content.cloneNode(true));
    gate.hidden = true;
  }

  confirmation.addEventListener("click", () => {
    try {
      sessionStorage.setItem(sessionKey, "yes");
    } catch {
      // The confirmation still works on this page when storage is disabled.
    }
    showAlcoholProducts();
    heading.focus({ preventScroll: true });
  });

  try {
    if (sessionStorage.getItem(sessionKey) === "yes") {
      showAlcoholProducts();
    }
  } catch {
    // Keep the confirmation visible when storage is unavailable.
  }
})();
