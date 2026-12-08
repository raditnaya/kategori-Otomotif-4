document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // HELPER: SYSTEM NOTIFIKASI TOAST
  // ==========================================
  function showToast(message, type = "success") {
    const toast = document.getElementById("toast-notification");
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast ${type}`;

    // Auto hide after 3 seconds
    setTimeout(() => {
      toast.className = "toast hidden";
    }, 3000);
  }

  // ==========================================
  // 1. KATALOG FILTER (armada.html)
  // ==========================================
  const armadaGrid = document.getElementById("armada-grid");
  if (armadaGrid) {
    const kategoriCheckboxes = document.querySelectorAll(".filter-kategori");
    const transmisiCheckboxes = document.querySelectorAll(".filter-transmisi");
    const opsiCheckboxes = document.querySelectorAll(".filter-opsi");
    const resetBtn = document.getElementById("btn-reset-filter");
    const cards = document.querySelectorAll(".armada-card");

    function filterArmada() {
      const selectedKategori = Array.from(kategoriCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);
      const selectedTransmisi = Array.from(transmisiCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);
      const selectedOpsi = Array.from(opsiCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);

      let count = 0;
      cards.forEach((card) => {
        const cardKategori = card.getAttribute("data-kategori");
        const cardTransmisi = card.getAttribute("data-transmisi");
        const cardOpsi = card.getAttribute("data-opsi").split(" ");

        const matchKategori = selectedKategori.length === 0 || selectedKategori.includes(cardKategori);
        const matchTransmisi = selectedTransmisi.length === 0 || selectedTransmisi.includes(cardTransmisi);
        const matchOpsi = selectedOpsi.length === 0 || selectedOpsi.some((op) => cardOpsi.includes(op));

        if (matchKategori && matchTransmisi && matchOpsi) {
          card.style.display = "block";
          count++;
        } else {
          card.style.display = "none";
        }
      });

      showToast(`Menampilkan ${count} unit kendaraan.`, "success");
    }

    const allCheckboxes = document.querySelectorAll('.sidebar-filter input[type="checkbox"]');
    allCheckboxes.forEach((cb) => cb.addEventListener("change", filterArmada));

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        allCheckboxes.forEach((cb) => (cb.checked = false));
        filterArmada();
        showToast("Filter telah di-reset", "success");
      });
    }
  }

  // ==========================================
  // 2. KALKULATOR RESERVASI (reservasi.html)
  // ==========================================
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    const selectUnit = document.getElementById("select-unit");
    const tipeSewaRadios = document.getElementsByName("tipe_sewa");
    const tglMulai = document.getElementById("tgl-mulai");
    const tglSelesai = document.getElementById("tgl-selesai");
    const selectLokasi = document.getElementById("select-lokasi");

    // UI Summary Elements
    const summaryUnit = document.getElementById("summary-unit");
    const summaryHargaHari = document.getElementById("summary-harga-hari");
    const summaryDurasi = document.getElementById("summary-durasi");
    const summaryDriver = document.getElementById("summary-driver");
    const summaryLokasi = document.getElementById("summary-lokasi");
    const summaryTotal = document.getElementById("summary-total");

    // Auto-select unit dari URL parameter (misal: reservasi.html?unit=avanza)
    const urlParams = new URLSearchParams(window.location.search);
    const unitParam = urlParams.get("unit");
    if (unitParam && selectUnit) {
      for (let option of selectUnit.options) {
        if (option.value === unitParam) {
          option.selected = true;
          break;
        }
      }
    }

    function calculateTotal() {
      const selectedOption = selectUnit.options[selectUnit.selectedIndex];
      const unitPrice = parseInt(selectedOption.getAttribute("data-price")) || 0;
      const unitText = selectedOption.value ? selectedOption.text.split("-")[0].trim() : "-";

      // Durasi Hari
      let days = 0;
      if (tglMulai.value && tglSelesai.value) {
        const start = new Date(tglMulai.value);
        const end = new Date(tglSelesai.value);
        const diffTime = end - start;
        days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (days <= 0) days = 1;
      }

      // Layanan Driver
      let isDriver = false;
      for (const radio of tipeSewaRadios) {
        if (radio.checked && radio.value === "driver") {
          isDriver = true;
          break;
        }
      }
      const driverFeePerDay = isDriver ? 150000 : 0;
      const totalDriverFee = driverFeePerDay * days;

      // Lokasi Fee
      const selectedLokasiOption = selectLokasi.options[selectLokasi.selectedIndex];
      const lokasiFee = parseInt(selectedLokasiOption.getAttribute("data-fee")) || 0;

      // Total Calculation
      const totalMobil = unitPrice * days;
      const grandTotal = totalMobil + totalDriverFee + lokasiFee;

      // Update Summary DOM
      summaryUnit.textContent = unitText;
      summaryHargaHari.textContent = `Rp ${unitPrice.toLocaleString("id-ID")}`;
      summaryDurasi.textContent = `${days} Hari`;
      summaryDriver.textContent = `Rp ${totalDriverFee.toLocaleString("id-ID")}`;
      summaryLokasi.textContent = `Rp ${lokasiFee.toLocaleString("id-ID")}`;
      summaryTotal.textContent = `Rp ${grandTotal.toLocaleString("id-ID")}`;
    }

    // Event Listeners for Live Calculation
    selectUnit.addEventListener("change", calculateTotal);
    tglMulai.addEventListener("change", calculateTotal);
    tglSelesai.addEventListener("change", calculateTotal);
    selectLokasi.addEventListener("change", calculateTotal);
    Array.from(tipeSewaRadios).forEach((r) => r.addEventListener("change", calculateTotal));

    // Initial Calculation
    calculateTotal();

    // Form Submit Notifikasi
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Reservasi Berhasil! Kami akan menghubungi WhatsApp Anda.", "success");
      bookingForm.reset();
      calculateTotal();
    });
  }

  // ==========================================
  // 3. FAQ ACCORDION (kontak.html)
  // ==========================================
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains("active");

      document.querySelectorAll(".accordion-item").forEach((i) => i.classList.remove("active"));

      if (!isOpen) {
        item.classList.add("active");
      }
    });
  });

  // ==========================================
  // 4. CONTACT FORM NOTIFIKASI (kontak.html)
  // ==========================================
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Pesan berhasil terkirim. Terima kasih telah menghubungi kami!", "success");
      contactForm.reset();
    });
  }
});
