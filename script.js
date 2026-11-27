document.addEventListener("DOMContentLoaded", () => {
  const languageSelector = document.getElementById("language-selector");

  // English is the default language
  const supportedLanguages = ["en", "ru", "zh"];
  let currentLanguage = "en";

  // Load the visitor's saved language, if available
  try {
    const savedLanguage = localStorage.getItem("gg_language");

    if (supportedLanguages.includes(savedLanguage)) {
      currentLanguage = savedLanguage;
    }
  } catch (error) {
    console.log("Language preference storage unavailable.");
  }

  function setLanguage(language) {
    if (!supportedLanguages.includes(language)) {
      language = "en";
    }

    currentLanguage = language;

    // Translate all elements
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");

      if (translations[language][key]) {
        element.textContent = translations[language][key];
      }
    });

    // Update website language metadata
    document.documentElement.lang = language;

    // Update selector
    languageSelector.value = language;

    // Save visitor preference
    try {
      localStorage.setItem("gg_language", language);
    } catch (error) {
      console.log("Unable to save language preference.");
    }
  }

  // When visitor changes language
  languageSelector.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });

  // Set initial language on page load
  setLanguage(currentLanguage);

  // Automatically update copyright year
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  console.log("Guangzhou Gateway website loaded.");
});
