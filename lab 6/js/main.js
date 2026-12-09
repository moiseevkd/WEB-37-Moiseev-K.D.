// Небольшие интерактивные сценарии для демонстрации работы интерфейса.
const amountButtons = document.querySelectorAll(".amount-button");
const customAmount = document.querySelector("#custom-amount");
const donationForm = document.querySelector("#donation-form");
const formMessage = document.querySelector("#form-message");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

amountButtons.forEach((button) => {
  button.addEventListener("click", () => {
    amountButtons.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    customAmount.value = "";
  });
});

customAmount.addEventListener("input", () => {
  amountButtons.forEach((button) => {
    button.classList.remove("is-selected");
    button.setAttribute("aria-pressed", "false");
  });
});

donationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const chosenButton = document.querySelector(".amount-button.is-selected");
  const amount = customAmount.value || (chosenButton ? chosenButton.dataset.amount : "500");
  const frequency = donationForm.querySelector('input[name="frequency"]:checked').value;
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount < 1 || numericAmount > 1000000) {
    formMessage.textContent = "Введите сумму от 1 до 1 000 000 рублей.";
    customAmount.focus();
    return;
  }

  const frequencyText = frequency === "monthly" ? "ежемесячную" : "разовую";
  formMessage.textContent = `Спасибо! Вы выбрали ${frequencyText} поддержку на сумму ${numericAmount.toLocaleString("ru-RU")} ₽. Это демонстрация — платёж не выполняется.`;
});

menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
  });
});
