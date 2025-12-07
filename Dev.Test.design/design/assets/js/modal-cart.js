document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
        ปิด Modal
    ========================== */
    const closeBtns = document.querySelectorAll('.qcart-closing-btn ion-button');
    const modal = document.querySelector('ion-modal');

    closeBtns.forEach(closeBtn => {
        closeBtn.addEventListener('click', () => {
            if (modal) modal.dismiss();
        });
    });

    /* ==========================
        ตัวแปรหลัก
    ========================== */
    const weightBtns = document.querySelectorAll(".weight-btn");
    const flavorBtns = document.querySelectorAll(".flavor-btn");

    const productPriceD = document.getElementById('product-price-d');
    const productPoints = document.getElementById('product-points');
    const productflavor = document.getElementById('product-flavor');

    const qtySub = document.getElementById("qty-sub");
    const qtyAdd = document.getElementById("qty-add");
    const qtyValue = document.getElementById("qty-value");

    const addToCartBtn = document.getElementById("add-to-cart");

    let selectedWeight = false;
    let selectedFlavor = false;
    let quantity = 0;

    let selectedWeightData = {
        weight: null,
        priceD: null,
        priceO: null,
        points: null
    };

    let selectedFlavorData = {
        flavor: null
    };

    qtyValue.textContent = quantity;


    /* ==========================
        เลือกน้ำหนัก
    ========================== */
    weightBtns.forEach(btn => {
        btn.addEventListener("click", () => {

            // รีเซ็ตค่าที่เกี่ยวข้อง
            flavorBtns.forEach(f => {
                f.classList.remove("active");
                f.classList.add("disable");
            });

            selectedFlavor = false;
            selectedFlavorData.flavor = null;
            productflavor.textContent = "None";

            quantity = 0;
            qtyValue.textContent = 0;
            qtySub.classList.add("disable");
            qtyAdd.classList.add("disable");
            qtyValue.classList.add("disable");

            addToCartBtn.classList.remove("add-f");
            addToCartBtn.classList.add("inactive-f");
            addToCartBtn.setAttribute("disabled", "true");

            // ตั้งค่าน้ำหนักใหม่
            selectedWeight = true;

            weightBtns.forEach(w => w.classList.remove("active"));
            btn.classList.add("active");

            selectedWeightData.weight = btn.getAttribute("weight");
            selectedWeightData.priceD = Number(btn.getAttribute("price-d"));
            selectedWeightData.priceO = Number(btn.getAttribute("price-o"));
            selectedWeightData.points = Number(btn.getAttribute("point"));

            console.log("⚖️ เปลี่ยนน้ำหนักใหม่:", selectedWeightData);

            // อัปเดตราคา
            productPoints.textContent = `฿${selectedWeightData.points.toLocaleString()}`;
            productPriceD.innerHTML =
                `฿${selectedWeightData.priceD.toLocaleString()} <span class="price-o">฿${selectedWeightData.priceO.toLocaleString()}</span>`;
            // ปลดล็อครสชาติ
            flavorBtns.forEach(f => f.classList.remove("disable"));

            updateAddToCartState();
        });
    });


    /* ==========================
        เลือกรสชาติ
    ========================== */
    flavorBtns.forEach(btn => {
        btn.addEventListener("click", () => {

            if (!selectedWeight) {
                alert("กรุณาเลือกน้ำหนักก่อน");
                return;
            }

            selectedFlavor = true;

            flavorBtns.forEach(f => f.classList.remove("active"));
            btn.classList.add("active");

            selectedFlavorData.flavor = btn.getAttribute("flavor");

            console.log("flavor =", selectedFlavorData.flavor);

            productflavor.textContent = selectedFlavorData.flavor;

            // ปลดล็อก Quantity
            qtySub.classList.remove("disable");
            qtyAdd.classList.remove("disable");
            qtyValue.classList.remove("disable");

            updateAddToCartState();
        });
    });


    /* ==========================
        Quantity + -
    ========================== */
    qtySub.addEventListener("click", () => {

        if (!selectedWeight || !selectedFlavor) return;

        if (quantity > 1) {
            quantity--;
            qtyValue.textContent = quantity;
            updateAddToCartState();
        }
    });

    qtyAdd.addEventListener("click", () => {

        if (!selectedWeight || !selectedFlavor) return;

        quantity++;
        qtyValue.textContent = quantity;

        updateAddToCartState();
    });


    /* ==========================
       อัปเดตปุ่ม Add to Cart
    ========================== */
    function updateAddToCartState() {
        if (selectedWeight && selectedFlavor && quantity >= 1) {
            addToCartBtn.classList.remove("inactive-f");
            addToCartBtn.classList.add("add-f");
            addToCartBtn.removeAttribute("disabled");
        }
    }


    /* ==========================
        Add to Cart
    ========================== */
    addToCartBtn.addEventListener("click", () => {

        if (addToCartBtn.classList.contains("inactive-f")) return;

        const finalData = {
            weight: selectedWeightData.weight,
            priceD: selectedWeightData.priceD,
            priceO: selectedWeightData.priceO,
            points: selectedWeightData.points,
            flavor: selectedFlavorData.flavor,
            quantity: quantity
        };

        console.log("🛒 ส่งข้อมูลไปตะกร้า:", finalData);

        if (modal) modal.dismiss(); // พับ modal

        resetModal(); // รีเซ็ต modal
    });


    /* ==========================
        Reset Modal เมื่อเปิดใหม่
    ========================== */
    modal.addEventListener("ionModalWillPresent", () => {
        resetModal();
    });


    function resetModal() {

        selectedWeight = false;
        selectedFlavor = false;
        quantity = 0;

        selectedWeightData = {
            weight: null,
            priceD: null,
            priceO: null,
            points: null
        };

        selectedFlavorData = { flavor: null };

        weightBtns.forEach(btn => btn.classList.remove("active"));
        flavorBtns.forEach(btn => {
            btn.classList.remove("active");
            btn.classList.add("disable");
        });

        qtySub.classList.add("disable");
        qtyAdd.classList.add("disable");
        qtyValue.classList.add("disable");
        qtyValue.textContent = 0;

        productPriceD.innerHTML = `฿0 <span class="price-o">฿0</span>`;
        productPoints.textContent = "0";
        productflavor.textContent = "None";

        addToCartBtn.classList.add("inactive-f");
        addToCartBtn.classList.remove("add-f");
        addToCartBtn.setAttribute("disabled", "true");

        console.log("🔄 Modal reset แล้ว");
    }

});

