// SLFA Website - Main JavaScript File
// Sierra Leone Football Association Dynamic Features

document.addEventListener("DOMContentLoaded", function () {
  // ==============================
  // 1. MOBILE NAVIGATION TOGGLE
  // ==============================
  const mobileMenuToggle = () => {
    const nav = document.querySelector("nav");
    const navContainer = document.querySelector(".nav-container");
    const navLinks = document.querySelector(".nav-links");

    // Create hamburger button for mobile
    const hamburgerBtn = document.createElement("button");
    hamburgerBtn.className = "hamburger-btn";
    hamburgerBtn.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

    // Insert hamburger button before nav links
    if (navContainer && navLinks) {
      navContainer.insertBefore(hamburgerBtn, navLinks);

      // Toggle mobile menu
      hamburgerBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        hamburgerBtn.classList.toggle("active");
        document.body.classList.toggle("menu-open");
      });

      // Close menu when clicking outside
      document.addEventListener("click", function (event) {
        if (
          !nav.contains(event.target) &&
          navLinks.classList.contains("active")
        ) {
          navLinks.classList.remove("active");
          hamburgerBtn.classList.remove("active");
          document.body.classList.remove("menu-open");
        }
      });
    }
  };

  // ==============================
  // 2. SMOOTH SCROLLING
  // ==============================
  const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: "smooth",
          });

          // Close mobile menu if open
          const navLinks = document.querySelector(".nav-links");
          const hamburgerBtn = document.querySelector(".hamburger-btn");
          if (navLinks && navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
            hamburgerBtn.classList.remove("active");
            document.body.classList.remove("menu-open");
          }
        }
      });
    });
  };

  // ==============================
  // 3. ACTIVE NAVIGATION HIGHLIGHTING
  // ==============================
  const activeNavHighlight = () => {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach((link) => {
      const linkHref = link.getAttribute("href");
      if (linkHref === currentPage) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  };

  // ==============================
  // 4. BACK TO TOP BUTTON
  // ==============================
  const backToTopButton = () => {
    const backToTopBtn = document.createElement("button");
    backToTopBtn.className = "back-to-top";
    backToTopBtn.innerHTML = "↑";
    backToTopBtn.setAttribute("aria-label", "Back to top");
    document.body.appendChild(backToTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add("show");
      } else {
        backToTopBtn.classList.remove("show");
      }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  };

  // ==============================
  // 5. FORM VALIDATION (Contact Page)
  // ==============================
  const formValidation = () => {
    const contactForm = document.querySelector(".contact-form form");
    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");
      let isValid = true;

      // Clear previous errors
      this.querySelectorAll(".error").forEach((error) => error.remove());
      this.querySelectorAll(".form-control").forEach((input) => {
        input.classList.remove("error-border");
      });

      // Name validation
      if (!name.value.trim()) {
        showError(name, "Name is required");
        isValid = false;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, "Email is required");
        isValid = false;
      } else if (!emailRegex.test(email.value)) {
        showError(email, "Please enter a valid email address");
        isValid = false;
      }

      // Message validation
      if (!message.value.trim()) {
        showError(message, "Message is required");
        isValid = false;
      } else if (message.value.trim().length < 10) {
        showError(message, "Message must be at least 10 characters");
        isValid = false;
      }

      if (isValid) {
        // Show success message
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
          showSuccessMessage(
            this,
            "Message sent successfully! We will get back to you soon."
          );
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          this.reset();
        }, 1500);
      }
    });

    function showError(input, message) {
      input.classList.add("error-border");
      const errorDiv = document.createElement("div");
      errorDiv.className = "error";
      errorDiv.textContent = message;
      errorDiv.style.color = "#e53e3e";
      errorDiv.style.fontSize = "0.875rem";
      errorDiv.style.marginTop = "0.25rem";
      input.parentNode.appendChild(errorDiv);
    }

    function showSuccessMessage(form, message) {
      const successDiv = document.createElement("div");
      successDiv.className = "success-message";
      successDiv.textContent = message;
      successDiv.style.backgroundColor = "#c6f6d5";
      successDiv.style.color = "#22543d";
      successDiv.style.padding = "1rem";
      successDiv.style.borderRadius = "0.375rem";
      successDiv.style.marginTop = "1rem";
      successDiv.style.textAlign = "center";
      form.appendChild(successDiv);

      // Remove success message after 5 seconds
      setTimeout(() => {
        successDiv.remove();
      }, 5000);
    }
  };

  // ==============================
  // 6. PLAYER MODAL POPUP
  // ==============================
  const playerModals = () => {
    const playerCards = document.querySelectorAll(".player-card");

    playerCards.forEach((card) => {
      const detailsBtn = card.querySelector(".player-details-btn");
      if (detailsBtn) {
        detailsBtn.addEventListener("click", function (e) {
          e.preventDefault();

          const playerName = card.querySelector(".player-name").textContent;
          const playerPosition =
            card.querySelector(".player-position").textContent;
          const playerClub =
            card.querySelector(".player-club span").textContent;
          const playerImage = card.querySelector(".player-image")?.src || "";
          const playerNumber =
            card.querySelector(".player-number")?.textContent || "";

          // Get stats
          const stats = [];
          card.querySelectorAll(".stat-item").forEach((stat) => {
            const value = stat.querySelector(".stat-value").textContent;
            const label = stat.querySelector(".stat-label").textContent;
            stats.push({ value, label });
          });

          // Create modal
          createPlayerModal({
            name: playerName,
            position: playerPosition,
            club: playerClub,
            image: playerImage,
            number: playerNumber,
            stats: stats,
          });
        });
      }
    });

    function createPlayerModal(player) {
      // Remove existing modal
      const existingModal = document.querySelector(".player-modal");
      if (existingModal) existingModal.remove();

      // Create modal HTML
      const modal = document.createElement("div");
      modal.className = "player-modal";
      modal.innerHTML = `
                <div class="modal-overlay"></div>
                <div class="modal-content">
                    <button class="modal-close">&times;</button>
                    <div class="modal-header">
                        <div class="modal-player-image">
                            <img src="${player.image}" alt="${player.name}">
                            <div class="modal-player-number">${
                              player.number
                            }</div>
                        </div>
                        <div class="modal-player-info">
                            <h2>${player.name}</h2>
                            <p class="modal-position">${player.position}</p>
                            <p class="modal-club">${player.club}</p>
                        </div>
                    </div>
                    <div class="modal-body">
                        <h3>Player Statistics</h3>
                        <div class="modal-stats">
                            ${player.stats
                              .map(
                                (stat) => `
                                <div class="modal-stat-item">
                                    <div class="modal-stat-value">${stat.value}</div>
                                    <div class="modal-stat-label">${stat.label}</div>
                                </div>
                            `
                              )
                              .join("")}
                        </div>
                        <div class="modal-bio">
                            <h3>Player Profile</h3>
                            <p>${
                              player.name
                            } is one of Sierra Leone's top football talents. ${
        player.position === "Goalkeeper"
          ? "Known for exceptional saves and commanding presence in goal."
          : player.position === "Defender"
          ? "A solid defender with excellent positioning and tackling skills."
          : player.position === "Midfielder"
          ? "A creative midfielder with excellent vision and passing ability."
          : "A prolific goal scorer with excellent finishing skills."
      }</p>
                            <p>Current club: <strong>${player.club}</strong></p>
                            <p>Position: <strong>${player.position}</strong></p>
                            <p>Jersey Number: <strong>${
                              player.number
                            }</strong></p>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn modal-close-btn">Close</button>
                    </div>
                </div>
            `;

      document.body.appendChild(modal);
      document.body.classList.add("modal-open");

      // Add event listeners to close modal
      const closeBtns = modal.querySelectorAll(
        ".modal-close, .modal-close-btn, .modal-overlay"
      );
      closeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          modal.remove();
          document.body.classList.remove("modal-open");
        });
      });

      // Close modal with Escape key
      document.addEventListener("keydown", function closeOnEscape(e) {
        if (e.key === "Escape") {
          modal.remove();
          document.body.classList.remove("modal-open");
          document.removeEventListener("keydown", closeOnEscape);
        }
      });
    }
  };

  // ==============================
  // 7. PLAYER FILTERING
  // ==============================
  const playerFiltering = () => {
    const categoryBtns = document.querySelectorAll(".category-btn");
    const playerCards = document.querySelectorAll(".player-card");

    categoryBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        // Remove active class from all buttons
        categoryBtns.forEach((b) => b.classList.remove("active"));
        // Add active class to clicked button
        this.classList.add("active");

        const filter = this.textContent.toLowerCase();

        playerCards.forEach((card) => {
          const position = card
            .querySelector(".player-position")
            .textContent.toLowerCase();

          if (
            filter === "all players" ||
            (filter === "attackers" &&
              (position.includes("forward") || position.includes("striker"))) ||
            (filter === "midfielders" && position.includes("midfielder")) ||
            (filter === "defenders" && position.includes("defender")) ||
            (filter === "goalkeepers" && position.includes("goalkeeper"))
          ) {
            card.style.display = "block";
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, 10);
          } else {
            card.style.opacity = "0";
            card.style.transform = "translateY(20px)";
            setTimeout(() => {
              card.style.display = "none";
            }, 300);
          }
        });
      });
    });
  };

  // ==============================
  // 8. MATCH COUNTDOWN TIMER
  // ==============================
  const matchCountdown = () => {
    const countdownElement = document.querySelector(".highlight-details");
    if (!countdownElement) return;

    // Set match date (next Saturday at 4:00 PM)
    const now = new Date();
    const matchDate = new Date();

    // Find next Saturday
    const daysUntilSaturday = (6 - now.getDay() + 7) % 7 || 7;
    matchDate.setDate(now.getDate() + daysUntilSaturday);
    matchDate.setHours(16, 0, 0, 0); // 4:00 PM

    function updateCountdown() {
      const now = new Date();
      const diff = matchDate - now;

      if (diff <= 0) {
        countdownElement.innerHTML = "Match in progress!";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const countdownHTML = `
                <div class="countdown-timer">
                    <div class="countdown-item">
                        <span class="countdown-value">${days}</span>
                        <span class="countdown-label">Days</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-value">${hours}</span>
                        <span class="countdown-label">Hours</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-value">${minutes}</span>
                        <span class="countdown-label">Minutes</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-value">${seconds}</span>
                        <span class="countdown-label">Seconds</span>
                    </div>
                </div>
            `;

      // Check if countdown already exists
      const existingCountdown =
        countdownElement.querySelector(".countdown-timer");
      if (existingCountdown) {
        existingCountdown.innerHTML = countdownHTML;
      } else {
        countdownElement.insertAdjacentHTML("afterend", countdownHTML);
      }
    }

    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
  };

  // ==============================
  // 9. VIDEO HIGHLIGHTS SWITCHER
  // ==============================
  const videoSwitcher = () => {
    window.changeVideo = function (videoUrl, videoTitle) {
      const iframe = document.querySelector(".iframe-container iframe");
      const videoTitleElement = document.querySelector(".main-video h3");

      if (iframe && videoTitleElement) {
        iframe.src = videoUrl;
        videoTitleElement.textContent = videoTitle;

        // Highlight active video in sidebar
        document.querySelectorAll(".sidebar-video").forEach((video) => {
          video.classList.remove("active");
        });
        event.target.closest(".sidebar-video").classList.add("active");
      }
    };

    // Add click handlers to sidebar videos
    document.querySelectorAll(".sidebar-video").forEach((video) => {
      video.addEventListener("click", function () {
        const videoUrl = this.getAttribute("onclick").match(/'([^']+)'/)[1];
        const videoTitle = this.querySelector(".video-title").textContent;
        changeVideo(videoUrl, videoTitle);
      });
    });
  };

  // ==============================
  // 10. IMAGE LAZY LOADING
  // ==============================
  const lazyLoadImages = () => {
    const images = document.querySelectorAll("img[data-src]");

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  };

  // ==============================
  // 11. TABLE SORTING (Matches Page)
  // ==============================
  const tableSorting = () => {
    const tableHeaders = document.querySelectorAll(
      ".match-table th[data-sort]"
    );

    tableHeaders.forEach((header) => {
      header.style.cursor = "pointer";
      header.addEventListener("click", function () {
        const table = this.closest("table");
        const columnIndex = Array.from(this.parentNode.children).indexOf(this);
        const sortType = this.dataset.sort;
        const isAscending = this.classList.contains("asc");

        // Clear previous sort indicators
        tableHeaders.forEach((h) => {
          h.classList.remove("asc", "desc");
        });

        // Toggle sort direction
        this.classList.toggle("asc", !isAscending);
        this.classList.toggle("desc", isAscending);

        // Sort table
        sortTable(table, columnIndex, !isAscending, sortType);
      });
    });

    function sortTable(table, col, asc, type) {
      const tbody = table.querySelector("tbody");
      const rows = Array.from(tbody.querySelectorAll("tr"));

      rows.sort((a, b) => {
        const aVal = a.children[col].textContent.trim();
        const bVal = b.children[col].textContent.trim();

        if (type === "numeric") {
          return asc ? aVal - bVal : bVal - aVal;
        } else if (type === "date") {
          return asc
            ? new Date(aVal) - new Date(bVal)
            : new Date(bVal) - new Date(aVal);
        } else {
          return asc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }
      });

      // Reorder rows
      rows.forEach((row) => tbody.appendChild(row));
    }
  };

  // ==============================
  // 12. INITIALIZE ALL FEATURES
  // ==============================
  const init = () => {
    mobileMenuToggle();
    smoothScroll();
    activeNavHighlight();
    backToTopButton();
    formValidation();
    playerModals();
    playerFiltering();
    matchCountdown();
    videoSwitcher();
    lazyLoadImages();
    tableSorting();

    // Add current year to footer
    const currentYear = new Date().getFullYear();
    document.querySelectorAll(".footer-bottom p").forEach((p) => {
      p.innerHTML = p.innerHTML.replace("2024", currentYear);
    });
  };

  // Initialize everything
  init();
});
