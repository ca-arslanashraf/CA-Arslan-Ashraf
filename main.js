(function () {
  var S = window.SITE, $ = function (s) { return document.querySelector(s); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (t) { var d = document.createElement("div"); d.textContent = t == null ? "" : t; return d.innerHTML; };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Photo placeholder if the photo file is missing
  var photo = $("#photo");
  function showPh() { photo.hidden = true; $("#photoPh").hidden = false; }
  photo.addEventListener("error", showPh);
  if (photo.complete && photo.naturalWidth === 0) showPh();

  // Mobile menu
  $("#menuBtn").addEventListener("click", function () {
    var o = $("#menu").classList.toggle("open"); this.setAttribute("aria-expanded", o);
  });
  $("#menu").addEventListener("click", function (e) { if (e.target.tagName === "A") $("#menu").classList.remove("open"); });

  // Reduce motion toggle
  $("#motionBtn").addEventListener("click", function () {
    reduced = !reduced; document.body.classList.toggle("reduce", reduced); this.setAttribute("aria-pressed", reduced);
  });
  if (reduced) document.body.classList.add("reduce");

  // Modal
  var modal = $("#modal");
  function openModal(html) { $("#mbody").innerHTML = html; modal.hidden = false; $("#close").focus(); }
  function closeModal() { modal.hidden = true; $("#mbody").innerHTML = ""; }
  $("#close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  // Certificates
  var isImg = function (f) { return /\.(jpe?g|png)$/i.test(f); };
  var certs = S.certificates.filter(function (c) { return !c.hidden; });
  var current = "All";
  function drawCerts() {
    var g = $("#certGrid"); g.innerHTML = "";
    var list = certs.filter(function (c) { return current === "All" || c.category === current; });
    if (!list.length) g.appendChild(el("p", "note", "No certificates in this category yet."));
    list.forEach(function (c) {
      var b = el("button", "card click tilt reveal in");
      var thumb = c.thumb || (isImg(c.file) ? c.file : "");
      b.innerHTML = '<div class="thumb"' + (thumb ? ' style="background-image:url(\'' + encodeURI(thumb) + '\')"' : "") + ">" + (thumb ? "" : (c.file ? "PDF" : "PLACEHOLDER")) + "</div>" +
        "<span>" + esc(c.category) + "</span><h4>" + esc(c.title) + "</h4>" +
        (c.issuer ? "<p>" + esc(c.issuer) + "</p>" : "") + (c.date ? "<p class='note'>" + esc(c.date) + "</p>" : "");
      b.addEventListener("click", function () {
        if (!c.file) return openModal("<h3>" + esc(c.title) + "</h3><p>This is a placeholder. Add a real file in <code>data/site-data.js</code>.</p>");
        var view = isImg(c.file) ? '<img src="' + encodeURI(c.file) + '" alt="' + esc(c.title) + '">' : '<iframe src="' + encodeURI(c.file) + '" title="' + esc(c.title) + '"></iframe>';
        openModal("<h3>" + esc(c.title) + "</h3>" + view + '<p><a class="btn gold" href="' + encodeURI(c.file) + '" download>Download</a></p>');
      });
      g.appendChild(b); tilt(b);
    });
  }
  var f = $("#filters");
  ["All"].concat(S.categories).forEach(function (cat) {
    var b = el("button", cat === "All" ? "on" : "", esc(cat));
    b.addEventListener("click", function () {
      current = cat; [].forEach.call(f.children, function (x) { x.classList.remove("on"); }); b.classList.add("on"); drawCerts();
    });
    f.appendChild(b);
  });

  // Skills
  Object.keys(S.skills).forEach(function (k) {
    var c = el("div", "card tilt reveal", "<h4>" + esc(k) + '</h4><div class="tags">' + S.skills[k].map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>");
    $("#skillGrid").appendChild(c);
  });

  // Projects
  S.projects.forEach(function (p) {
    var links = (p.link ? '<a class="btn" target="_blank" rel="noopener" href="' + encodeURI(p.link) + '">View Project</a> ' : "") +
      (p.github ? '<a class="btn" target="_blank" rel="noopener" href="' + encodeURI(p.github) + '">GitHub</a>' : "");
    $("#projGrid").appendChild(el("div", "card tilt reveal",
      '<div class="thumb"' + (p.image ? ' style="background-image:url(\'' + encodeURI(p.image) + '\')"' : "") + ">" + (p.image ? "" : "IMAGE") + "</div><h4>" + esc(p.title) + "</h4><p>" + esc(p.description) +
      '</p><div class="tags">' + (p.tools || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div><p>" + (links || '<span class="note">Link coming soon</span>') + "</p>"));
  });

  // Journal (click to read)
  S.articles.forEach(function (a) {
    var b = el("button", "card click tilt reveal", "<span>" + esc(a.topic) + "</span><h4>" + esc(a.title) + "</h4><p>" + esc(a.summary) + "</p>" + (a.date ? "<p class='note'>" + esc(a.date) + "</p>" : ""));
    b.addEventListener("click", function () {
      openModal("<h3>" + esc(a.title) + "</h3>" + String(a.body).split(/\n\s*\n/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
    });
    $("#artGrid").appendChild(b);
  });

  // 3D tilt
  function tilt(n) {
    n.addEventListener("mousemove", function (e) {
      if (reduced) return; var r = n.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      n.style.transform = "perspective(700px) rotateY(" + x * 12 + "deg) rotateX(" + -y * 12 + "deg)";
    });
    n.addEventListener("mouseleave", function () { n.style.transform = ""; });
  }
  [].forEach.call(document.querySelectorAll(".tilt"), tilt);

  // Reveal on scroll + active nav
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("in"); }); }, { threshold: .1 });
  [].forEach.call(document.querySelectorAll(".reveal, section .card, .glass"), function (n) { n.classList.add("reveal"); io.observe(n); });
  var links = [].slice.call(document.querySelectorAll("#menu a"));
  var so = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); }); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  [].forEach.call(document.querySelectorAll("section[id]"), function (s) { so.observe(s); });

  // CV preview fallback: PDF previews are not shown on some phones
  if (/Android|iPhone|iPad/i.test(navigator.userAgent)) $("#cvFrame").style.display = "none";

  // Contact form (really sends through Formspree)
  var form = $("#form"), st = $("#status");
  form.addEventListener("submit", function (e) {
    e.preventDefault(); st.className = ""; st.textContent = "";
    var ok = true;
    ["name", "email", "subject", "message"].forEach(function (n) {
      var i = form.elements[n], v = i.value.trim();
      var bad = !v || (n === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
      i.classList.toggle("bad", bad); if (bad) ok = false;
    });
    if (!ok) { st.className = "err"; st.textContent = "Please fill in every field with valid details."; return; }
    if (form.elements._gotcha.value) return;
    if (!S.formspreeId || S.formspreeId === "YOUR_FORM_ID") {
      st.className = "err"; st.innerHTML = 'The form is not set up yet. Please email me directly at <a href="mailto:malikarslan05432@gmail.com">malikarslan05432@gmail.com</a>.'; return;
    }
    st.textContent = "Sending…";
    fetch("https://formspree.io/f/" + S.formspreeId, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw 0; st.className = "ok"; st.textContent = "Thank you! Your message was sent."; form.reset(); })
      .catch(function () { st.className = "err"; st.textContent = "Sorry, sending failed. Please email me directly."; });
  });

  // 3D background: gold wireframe knot + particles (skipped if Three.js is blocked or reduced motion)
  if (window.THREE) {
    var cv = $("#bg"), R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    var small = window.innerWidth < 700; R.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 2));
    var sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 100); cam.position.z = 8;
    var knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.6, .45, small ? 80 : 140, 12), new THREE.MeshBasicMaterial({ color: 0xd4b878, wireframe: true, transparent: true, opacity: .22 }));
    knot.position.x = small ? 0 : 4.2; sc.add(knot);
    var n = small ? 120 : 300, pos = new Float32Array(n * 3);
    for (var i = 0; i < pos.length; i++) pos[i] = (Math.random() - .5) * 20;
    var pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    var pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xd4b878, size: .04, transparent: true, opacity: .6 })); sc.add(pts);
    var mx = 0, my = 0;
    addEventListener("mousemove", function (e) { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
    function size() { R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
    addEventListener("resize", size); size();
    (function loop() {
      if (!reduced && !document.hidden) {
        knot.rotation.x += .003; knot.rotation.y += .004; pts.rotation.y += .0006;
        cam.position.x += (mx * 1.2 - cam.position.x) * .04; cam.position.y += (-my * 1.2 - cam.position.y) * .04; cam.lookAt(0, 0, 0);
      }
      R.render(sc, cam); requestAnimationFrame(loop);
    })();
  }
  drawCerts();
})();
