(function(){
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pages = document.querySelectorAll(".page"),
      dots = document.querySelectorAll("#dots i"),
      title = document.getElementById("title"),
      nameEl = document.getElementById("name"),
      cur = -1;

  /* floating teddies, ribbons and hearts */
  var fl = document.getElementById("float"), icons = ["🧸","🧸","🧸","🎀","💗","🌸","🧸","💛","🌸","🧸","💗","🎀","🧸","💛","🌸","🧸"];
  for (var i = 0; i < (reduce ? 8 : 16); i++){
    var s = document.createElement("span");
    s.className = "fl"; s.textContent = icons[i % icons.length];
    s.style.left = (Math.random() * 92) + "vw";
    s.style.fontSize = (1.6 + Math.random() * 2.4) + "rem";
    s.style.setProperty("--sw", (Math.random() * 60 - 30) + "px");
    s.style.animationDuration = (14 + Math.random() * 14) + "s";
    s.style.animationDelay = (-Math.random() * 24) + "s";
    fl.appendChild(s);
  }

  function write(text){
    title.innerHTML = ""; title.setAttribute("aria-label", text);
    Array.from(text).forEach(function(ch, k){
      var e = document.createElement("span");
      e.className = "l"; e.setAttribute("aria-hidden", "true");
      e.textContent = ch === " " ? "\u00a0" : ch;
      e.style.animationDelay = (.3 + k * .14) + "s";
      title.appendChild(e);
    });
  }

  function go(n){
    if (n === cur) return;
    pages.forEach(function(p, k){ p.classList.toggle("active", k === n); });
    dots.forEach(function(d, k){ d.classList.toggle("on", k === n); });
    if (n === 3){ write("I\u2019m sorry"); }
    cur = n;
  }

  document.querySelectorAll("[data-next]").forEach(function(b){
    b.addEventListener("click", function(e){
      var r = b.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 14);
      go(cur + 1);
    });
  });

  document.getElementById("forgive").addEventListener("click", function(){
    var r = this.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 90);
    setTimeout(function(){ burst(innerWidth * .22, innerHeight * .55, 45); }, 450);
    setTimeout(function(){ burst(innerWidth * .78, innerHeight * .5, 45); }, 850);
    write("Thank you");
    var who = nameEl.textContent.trim() || "you";
    document.getElementById("l1").textContent = "Thank you for giving me another chance, " + who + ".";
    document.getElementById("l2").textContent = "I’ll hold on to this and take care of it.";
    this.style.display = "none";
  });
  document.getElementById("again").addEventListener("click", function(){
    document.getElementById("l1").textContent = "I know for the past few days I've been distant and not myself.";
    document.getElementById("l2").textContent = "You deserve attention, made feel loved,  and I promise to do better.";
    document.getElementById("l3").textContent = "I hope you can forgive me and promise me to when things go the way u don't want to you'll tell me.";
    document.getElementById("l4").textContent = "I love you so much and I don't want to lose you.";
    document.getElementById("l5").textContent = "I know I've made you sad, and I'm truly sorry.";
    document.getElementById("forgive").style.display = "";
    cur = -1; go(0);
  });

  /* heart bursts on canvas */
  var cv = document.getElementById("fx"), ctx = cv.getContext("2d"), W, H, dpr, parts = [];
  function size(){ dpr = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
  addEventListener("resize", size); size();
  var pal = ["#ff7a93","#e8486a","#f6a5b5","#f3c677","#ffd9d4"];
  function heart(p){
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(p.s, p.s);
    ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.beginPath();
    ctx.moveTo(0,-.45); ctx.bezierCurveTo(0,-.95,-.95,-.95,-.95,-.3);
    ctx.bezierCurveTo(-.95,.25,0,.6,0,.95); ctx.bezierCurveTo(0,.6,.95,.25,.95,-.3);
    ctx.bezierCurveTo(.95,-.95,0,-.95,0,-.45); ctx.fill(); ctx.restore();
  }
  function burst(cx, cy, n){
    if (reduce) n = Math.ceil(n / 3);
    for (var i = 0; i < n; i++){
      var a = Math.random() * 6.283, sp = (2 + Math.random() * 7) * dpr;
      parts.push({x: cx * dpr, y: cy * dpr, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3 * dpr,
        s: (6 + Math.random() * 12) * dpr, r: Math.random() * 6, vr: (Math.random() - .5) * .15,
        a: 1, life: 1, g: .12 * dpr, c: pal[(Math.random() * pal.length) | 0]});
    }
  }
  (function tick(){
    ctx.clearRect(0, 0, W, H);
    for (var i = parts.length - 1; i >= 0; i--){
      var p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .985; p.r += p.vr; p.life -= .009; p.a = Math.max(0, p.life);
      if (p.life <= 0){ parts.splice(i, 1); continue; }
      heart(p);
    }
    requestAnimationFrame(tick);
  })();

  go(0);
})();