(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const progress = document.getElementById("scrollProgress");
  const typedName = document.getElementById("typedName");
  const skillBars = document.getElementById("skillBars");
  const cursorGlow = document.getElementById("cursorGlow");
  const cursorDot = document.getElementById("cursorDot");
  const canvas = document.getElementById("particles");
  const navLinks = [...document.querySelectorAll(".nav-menu a")];
  const sections = [...document.querySelectorAll("main section[id]")];

  const closeMenu = () => {
    navMenu.classList.remove("open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  };

  navToggle.addEventListener("click", () => {
    const open = !navMenu.classList.contains("open");
    navMenu.classList.toggle("open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${value}%`;
  };

  const updateActiveNav = () => {
    const headerHeight = header?.offsetHeight || 80;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
    let current = sections[0]?.id;
    if (atBottom) {
      current = sections[sections.length - 1]?.id;
    } else {
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= headerHeight + 48) current = section.id;
      });
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", () => {
    updateProgress();
    updateActiveNav();
  }, { passive: true });
  updateProgress();
  updateActiveNav();

  const reveals = [...document.querySelectorAll("[data-reveal]")];
  reveals.forEach((el, index) => {
    el.style.setProperty("--delay", `${(index % 6) * 70}ms`);
  });

  if (reduceMotion) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -2% 0px" });
    reveals.forEach((el) => revealObserver.observe(el));
  }

  const fillBars = () => {
    skillBars.querySelectorAll(".skill-row").forEach((row, index) => {
      const level = row.dataset.level;
      const fill = row.querySelector(".bar span");
      fill.style.setProperty("--level", `${level}%`);
      window.setTimeout(() => {
        fill.style.width = `${level}%`;
      }, reduceMotion ? 0 : index * 90);
    });
  };

  if (skillBars) {
    if (reduceMotion) {
      fillBars();
    } else {
      const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillBars();
            skillObserver.disconnect();
          }
        });
      }, { threshold: 0.35 });
      skillObserver.observe(skillBars);
    }
  }

  if (typedName && !reduceMotion) {
    const full = typedName.textContent;
    typedName.textContent = "";
    let i = 0;
    const tick = () => {
      typedName.textContent = full.slice(0, i);
      i += 1;
      if (i <= full.length) window.setTimeout(tick, 70);
    };
    tick();
  }

  if (!reduceMotion) {
    document.querySelectorAll(".glass-card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        if (!finePointer) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-8px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  if (finePointer && !reduceMotion) {
    document.body.classList.add("cursor-on");
    let glowX = window.innerWidth / 2;
    let glowY = window.innerHeight / 2;
    let mouseX = glowX;
    let mouseY = glowY;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    const hoverables = "a, button, .glass-card, .tech-badges li, .tags li";
    document.addEventListener("mouseover", (event) => {
      if (event.target.closest(hoverables)) document.body.classList.add("cursor-hover");
    });
    document.addEventListener("mouseout", (event) => {
      if (event.target.closest(hoverables)) document.body.classList.remove("cursor-hover");
    });

    const follow = () => {
      glowX += (mouseX - glowX) * 0.18;
      glowY += (mouseY - glowY) * 0.18;
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
      requestAnimationFrame(follow);
    };
    follow();
  }

  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(70, Math.floor((width * height) / 22000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 77, 106, 0.7)";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            ctx.strokeStyle = `rgba(255, 31, 61, ${0.16 * (1 - dist / 110)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else draw();
    });
  }

  const tryImage = (src) => fetch(src, { method: "HEAD" })
    .then((response) => (response.ok ? src : null))
    .catch(() => null);

  const initGallery = async (cover) => {
    const folder = cover.dataset.folder;
    const title = cover.dataset.title || "Project";
    const track = cover.querySelector(".gallery-track");
    const dots = cover.querySelector(".gallery-dots");
    const prev = cover.querySelector(".gallery-nav.prev");
    const next = cover.querySelector(".gallery-nav.next");
    const viewport = cover.querySelector(".gallery-viewport");
    const extensions = ["jpg", "jpeg", "png", "webp"];
    const found = [];

    for (let i = 1; i <= 8; i += 1) {
      let match = null;
      for (const ext of extensions) {
        match = await tryImage(`${folder}/${i}.${ext}`);
        if (match) break;
      }
      if (!match) break;
      found.push(match);
    }

    found.forEach((src, index) => {
      const slide = document.createElement("figure");
      slide.className = "gallery-slide";
      const img = document.createElement("img");
      img.src = src;
      img.alt = `${title} screenshot ${index + 1}`;
      img.width = 960;
      img.height = 640;
      slide.appendChild(img);
      track.appendChild(slide);
    });

    if (!found.length) return;

    cover.classList.add("has-photo");
    if (found.length > 1) cover.classList.add("has-photos");

    let index = 0;
    const count = found.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const go = (nextIndex, animate = true) => {
      index = (nextIndex + count) % count;
      track.style.transition = animate && !reduce ? "transform 0.35s ease" : "none";
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.querySelectorAll("button").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-selected", String(i === index));
      });
    };

    dots.innerHTML = "";
    found.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `${title} photo ${i + 1}`);
      dot.addEventListener("click", () => go(i));
      dots.appendChild(dot);
    });

    prev?.addEventListener("click", () => go(index - 1));
    next?.addEventListener("click", () => go(index + 1));

    let startX = 0;
    let delta = 0;
    let dragging = false;

    const onPointerDown = (event) => {
      if (count < 2) return;
      dragging = true;
      startX = event.clientX;
      delta = 0;
      track.style.transition = "none";
      viewport.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
      if (!dragging) return;
      delta = event.clientX - startX;
      const width = viewport.clientWidth || 1;
      track.style.transform = `translateX(calc(-${index * 100}% + ${delta}px))`;
      if (Math.abs(delta) > width * 0.08) event.preventDefault();
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      const width = viewport.clientWidth || 1;
      if (delta < -width * 0.18) go(index + 1);
      else if (delta > width * 0.18) go(index - 1);
      else go(index);
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);
    viewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") go(index - 1);
      if (event.key === "ArrowRight") go(index + 1);
    });
    viewport.setAttribute("tabindex", "0");
    go(0, false);
  };

  document.querySelectorAll("[data-gallery]").forEach((cover) => {
    initGallery(cover);
  });
})();
