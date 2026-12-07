/* ==========================================================================
   ANIMATIONS.JS — Grille tech canvas, curseur lumineux, scroll reveal,
   compteurs animés, écriture dactylographiée & terminal Cherif Rami.
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initCyberCanvas() {
    let canvas = document.getElementById("cyber-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "cyber-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0, height = 0, nodes = [], rafId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(40, Math.max(16, Math.floor((width * height) / 44000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.8 + 1
      }));
    }

    function drawGrid() {
      const step = 64;
      ctx.strokeStyle = "rgba(0, 229, 255, 0.045)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
      for (let y = 0; y < height; y += step) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
      ctx.stroke();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      drawGrid();
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.fillStyle = "rgba(0, 229, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 145) {
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / 145) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }
      if (!prefersReducedMotion) rafId = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener("resize", () => { resize(); if (prefersReducedMotion) tick(); }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
      else if (!document.hidden && !prefersReducedMotion && !rafId) { rafId = requestAnimationFrame(tick); }
    });
  }

  function initCursorGlow() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);

    let mx = -500, my = -500, cx = -500, cy = -500;
    window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    function follow() {
      cx += (mx - cx) * 0.16;
      cy += (my - cy) * 0.16;
      glow.style.left = `${cx}px`;
      glow.style.top = `${cy}px`;
      requestAnimationFrame(follow);
    }
    requestAnimationFrame(follow);
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -25px 0px" });
    items.forEach((el) => observer.observe(el));
  }

  /* Compteurs numériques animés */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const runCounter = (el) => {
      const target = Number(el.getAttribute("data-count"));
      const suffix = el.getAttribute("data-suffix") || "";
      if (prefersReducedMotion || isNaN(target)) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const duration = 900;
      const start = performance.now();
      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          runCounter(e.target);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.25 });
    counters.forEach((c) => obs.observe(c));
  }

  /* Animation d'écriture sur la page d'accueil (4 expressions exactes) */
  function initTypingEffect() {
    const target = document.getElementById("typing-text");
    if (!target) return;

    const phrases = [
      "Technicien systèmes et réseaux",
      "Administration des infrastructures",
      "Configuration Cisco",
      "Linux et cybersécurité"
    ];

    if (prefersReducedMotion) {
      target.textContent = phrases[0];
      return;
    }

    let pIdx = 0, cIdx = 0, deleting = false;
    function loop() {
      const phrase = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        target.textContent = phrase.slice(0, cIdx);
        if (cIdx === phrase.length) { deleting = true; setTimeout(loop, 1800); return; }
        setTimeout(loop, 52);
      } else {
        cIdx--;
        target.textContent = phrase.slice(0, cIdx);
        if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; setTimeout(loop, 320); return; }
        setTimeout(loop, 30);
      }
    }
    loop();
  }

  /* Terminal animé avec les 6 commandes exactes */
  function initHeroTerminal() {
    const terminal = document.getElementById("hero-terminal-body");
    if (!terminal) return;

    const lines = [
      { type: "cmd", text: "cherif@sisr-lab:~$ whoami" },
      { type: "out", text: "cherif-rami | BTS SIO SISR (INGETIS Paris 2024-2026)" },
      { type: "cmd", text: "cherif@sisr-lab:~$ ip addr" },
      { type: "out", text: "2: eth0: <UP,LOWER_UP> inet 10.10.20.15/24 • wg0: 10.8.0.1/24" },
      { type: "cmd", text: "cherif@sisr-lab:~$ ip route" },
      { type: "out", text: "default via 10.10.20.1 dev eth0 • 10.8.0.0/24 dev wg0" },
      { type: "cmd", text: "cherif@sisr-lab:~$ ping -c 2 10.10.20.1" },
      { type: "ok", text: "2 packets transmitted, 2 received, 0% packet loss" },
      { type: "cmd", text: "cherif@sisr-lab:~$ systemctl status ssh" },
      { type: "ok", text: "● ssh.service - OpenBSD Secure Shell server (active: running)" },
      { type: "cmd", text: "cherif@sisr-lab:~$ git status" },
      { type: "out", text: "On branch main — portfolio-bts-sio-sisr clean" }
    ];

    if (prefersReducedMotion) {
      terminal.innerHTML = lines
        .map((l) => `<div class="${l.type === "cmd" ? "term-cmd" : l.type === "ok" ? "term-ok" : ""}">${l.text}</div>`)
        .join("");
      return;
    }

    let idx = 0;
    function nextLine() {
      if (idx >= lines.length) {
        const end = document.createElement("div");
        end.className = "term-cmd";
        end.innerHTML = 'cherif@sisr-lab:~$ <span class="typing-cursor"></span>';
        terminal.appendChild(end);
        return;
      }
      const item = lines[idx];
      const div = document.createElement("div");
      div.className = item.type === "cmd" ? "term-cmd" : item.type === "ok" ? "term-ok" : "";
      terminal.appendChild(div);

      if (item.type === "cmd") {
        let i = 0;
        const t = setInterval(() => {
          i++;
          div.textContent = item.text.slice(0, i);
          if (i >= item.text.length) {
            clearInterval(t);
            idx++;
            setTimeout(nextLine, 220);
          }
        }, 20);
      } else {
        div.textContent = item.text;
        idx++;
        setTimeout(nextLine, 280);
      }
    }

    terminal.innerHTML = "";
    nextLine();
  }

  window.PortfolioAnimations = { initScrollReveal, initCounters };

  document.addEventListener("DOMContentLoaded", () => {
    initCyberCanvas();
    initCursorGlow();
    initScrollReveal();
    initCounters();
    initTypingEffect();
    initHeroTerminal();
  });
})();
