const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "fa";

function changeLanguage() {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
    element.innerHTML = element.getAttribute(
      currentLanguage === "fa" ? "data-fa" : "data-en"
    );
  });

  document.title =
    currentLanguage === "fa"
      ? "HomaLearn | خانه یادگیری"
      : "HomaLearn | Learning Home";

  languageBtn.textContent =
    currentLanguage === "fa" ? "English" : "فارسی";
}

languageBtn.addEventListener("click", changeLanguage);

document.getElementById("year").textContent =
  new Date().getFullYear();
