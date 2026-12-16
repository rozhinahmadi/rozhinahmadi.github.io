/* Single source for the site navigation.
   Loaded as a parser-blocking classic script (no async, no defer)
   so document.write inserts the bar before the page paints.
   Edit links here only. Do not copy this markup into HTML files. */
(function () {
  if (document.readyState !== "loading") {
    console.error("nav.js must run during parsing. Remove async or defer.");
    return;
  }

  var src = document.currentScript.src;
  var root = src.replace(/js\/nav\.js(?:\?.*)?$/, "");
  var path = location.pathname;
  var onHome = /\/(?:index\.html)?$/.test(path);

  function href(hash) {
    return onHome ? hash : root + hash;
  }

  var items = [
    ["/portfolio.html", "Portfolio"],
    ["#work", "Work"],
    ["#publications", "Publications"],
    ["#teaching", "Teaching"],
    ["#experience", "Experience"],
    ["#about", "About"],
    ["#resume", "Resume"]
  ];

  var links = items.map(function (item) {
    var isPage = item[0].charAt(0) === "/";
    var url = isPage ? root + item[0].slice(1) : href(item[0]);
    var current = isPage && path.slice(-item[0].length) === item[0] ? ' aria-current="page"' : "";
    return '<li><a href="' + url + '"' + current + ">" + item[1] + "</a></li>";
  }).join("");

  document.write(
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site-header">' +
      '<nav class="nav" aria-label="Primary">' +
        '<a class="nav-mark" href="' + root + '">' +
          '<span class="nav-mark-block" aria-hidden="true"></span>' +
          "<span>Rozhin Ahmadi</span>" +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">Menu</button>' +
        '<ul class="nav-links" id="nav-menu">' + links + "</ul>" +
      "</nav>" +
    "</header>"
  );
})();
