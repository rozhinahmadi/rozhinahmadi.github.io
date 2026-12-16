/* Single source for the site footer. Parser-blocking on purpose. See nav.js. */
(function () {
  if (document.readyState !== "loading") {
    console.error("footer.js must run during parsing. Remove async or defer.");
    return;
  }

  var src = document.currentScript.src;
  var root = src.replace(/js\/footer\.js(?:\?.*)?$/, "");

  document.write(
    '<footer class="site-footer">' +
      '<div class="wrap footer-inner">' +
        "<p>© 2026 Rozhin Ahmadi · Burnaby, BC</p>" +
        '<ul class="footer-links">' +
          '<li><a href="mailto:rozhinahmadi681&#64;gmail.com">Email</a></li>' +
          '<li><a href="https://www.linkedin.com/in/rozhin-ahmadi1999" target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a></li>' +
          '<li><a href="' + root + 'assets/resume/Rozhin-Ahmadi-Resume-Building-Energy.pdf" download>Resume: Building Energy</a></li>' +
          '<li><a href="' + root + 'assets/resume/Rozhin-Ahmadi-Resume-Air-Quality.pdf" download>Resume: Air Quality</a></li>' +
        "</ul>" +
      "</div>" +
    "</footer>"
  );
})();
