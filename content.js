(function () {
  // Helps ensure dark styles apply after dynamic page loads
  const observer = new MutationObserver(() => {
    document.documentElement.setAttribute("data-dark-mode", "true");
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();