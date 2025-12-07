document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------------------------
    // SWIPER
    // -------------------------------------------------
    const slider = document.querySelector(".pd-image-slider.swiper");
    const slideCountEl = document.querySelector(".slide-count span");

    if (slider && slideCountEl) {
        const wrapper = slider.querySelector(".swiper-wrapper");
        let slides = slider.querySelectorAll(".swiper-slide");
        const originalCount = slides.length;

        // duplicate ถ้าจำเป็น
        if (originalCount < 2) {
            const need = 2 - originalCount;
            for (let i = 0; i < need; i++) {
                const clone = slides[i % originalCount].cloneNode(true);
                wrapper.appendChild(clone);
            }
            slides = slider.querySelectorAll(".swiper-slide");
        }

        const swiper = new Swiper(".pd-image-slider.swiper", {
            loop: true,
            speed: 400,
            spaceBetween: 10,
            pagination: { el: ".swiper-pagination", clickable: true },
            navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
            on: {
                slideChange() {
                    slideCountEl.textContent = `${this.realIndex + 1}/${originalCount}`;
                }
            }
        });

        slideCountEl.textContent = `1/${originalCount}`;
    }

    // -------------------------------------------------
    // ปุ่มทั้งหมด - ใช้รูปแบบปลอดภัย
    // -------------------------------------------------
    const safeClick = (selector, action) => {
        const el = document.querySelector(selector);
        if (el) el.addEventListener("click", action);
    };

    safeClick(".header-btn.back-btn", () => alert("กลับสู่หน้าหลัก"));
    safeClick(".cart-btn", () => alert("ไปที่ตะกร้า"));
    safeClick(".message-btn", () => alert("ไปหน้าข้อความ"));
    safeClick(".supp-btn", () => alert("แสดง Supplement Fact"));
    safeClick(".cf1", () => alert("Baam Mass add to cart"));
    safeClick(".cf2", () => alert("Baam Soy Mass add to cart"));
    safeClick(".cf3", () => alert("Baam Iso Soy add to cart"));
    safeClick(".cf4", () => alert("Baam Absolute Zero add to cart"));

    // -------------------------------------------------
    // TAB เปลี่ยน section
    // -------------------------------------------------
    const seg = document.querySelector("#pd-segment");
    const sections = document.querySelectorAll("section[id^='section-']");

    if (seg && sections.length > 0) {
        const showSection = (index) => {
            sections.forEach((sec, i) => {
                sec.style.display = (i + 1 === index) ? "block" : "none";
            });
        };

        showSection(1);

        seg.addEventListener("ionChange", (ev) => {
            showSection(parseInt(ev.detail.value));
        });
    }

});

document.addEventListener("DOMContentLoaded", () => {
    const weightBtns = document.querySelectorAll(".weight-btn");

    const productWeight = document.getElementById("product-weight");
    const productPriceD = document.getElementById("product-price-d");
    const productPriceO = document.getElementById("product-price-o");
    const productPoints = document.getElementById("product-points");

    weightBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // ลบ class active จากปุ่มอื่น
        weightBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

      // ดึงข้อมูลจาก attribute ของปุ่ม
        const weight = btn.getAttribute("weight");
        const priceD = Number(btn.getAttribute("price-d"));
        const priceO = Number(btn.getAttribute("price-o"));
        const point = Number(btn.getAttribute("point"));

      // แสดงข้อมูล
        productWeight.textContent = weight;
        productPriceD.innerHTML = `฿${priceD.toLocaleString()} <span class="price-o" id="product-price-o">฿${priceO.toLocaleString()}</span>`;
        productPoints.textContent = `${point.toLocaleString()}`;

        console.log(`Selected: ${weight}, D:${priceD}, O:${priceO}, points:${point}`);
    });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const writeBtn = document.querySelector(".re-write-btn");
    const modal = document.querySelector("#review-modal");
    const closeBtn = document.querySelector("#close-review");
    const submitBtn = document.querySelector("#submit-review");

    if (writeBtn && modal) {
        writeBtn.addEventListener("click", () => {
            modal.present();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.dismiss();
        });
    }

    if (submitBtn) {
        submitBtn.addEventListener("click", () => {
            const rating = document.querySelector("#review-rating").value;
            const text = document.querySelector("#review-text").value;

            if (!rating || !text.trim()) {
                alert("Please fill all fields.");
                return;
            }

            console.log("Review submitted:", { rating, text });
            alert("Review submitted successfully!");

            modal.dismiss();
        });
    }
});

const likeButtons = document.querySelectorAll("ion-button.like, ion-button.like-active");

likeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const isActive = btn.classList.contains("like-active");

        // Toggle class
        btn.classList.toggle("like-active", !isActive);
        btn.classList.toggle("like", isActive);

        // Update number
        let count = parseInt(btn.textContent);

        btn.textContent = isActive ? count - 1 : count + 1;
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const favBtn = document.querySelector(".favorite-btn");

    if (!favBtn) return; // ไม่มีปุ่ม → ไม่ต้องทำงาน

    favBtn.addEventListener("click", () => {

        // หา icon แบบปลอดภัย (บางครั้ง Ionic render ช้า)
        let icon = favBtn.querySelector("ion-icon");

        // ถ้ายังไม่มี => สร้างใหม่
        if (!icon) {
            icon = document.createElement("ion-icon");
            icon.setAttribute("name", "star-outline");
            favBtn.appendChild(icon);
        }

        const isActive = favBtn.classList.contains("s-active");

        if (isActive) {
            favBtn.classList.remove("s-active");
            favBtn.classList.add("s-inactive");
            icon.setAttribute("name", "star-outline");
        } else {
            favBtn.classList.remove("s-inactive");
            favBtn.classList.add("s-active");
            icon.setAttribute("name", "star");
        }
    });
});

const slider = document.getElementById("dragScroll");

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
    isDown = true;
    slider.classList.add("active");
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
    isDown = false;
});

slider.addEventListener("mouseup", () => {
    isDown = false;
});

slider.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5; // ความเร็วลาก
    slider.scrollLeft = scrollLeft - walk;
});

// รองรับโทรศัพท์มือถือ
slider.addEventListener("touchstart", (e) => {
    isDown = true;
    startX = e.touches[0].pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener("touchend", () => {
    isDown = false;
});

slider.addEventListener("touchmove", (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
});

