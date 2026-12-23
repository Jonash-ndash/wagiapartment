document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // 2. Copy KCB Account Number
  const copyBtn = document.getElementById("copyAccBtn");
  const accNumber = document.getElementById("kcbAcc");
  if (copyBtn && accNumber) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(accNumber.textContent.trim()).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        copyBtn.style.background = "#1b7a43";
        setTimeout(() => {
          copyBtn.textContent = originalText;
          copyBtn.style.background = "";
        }, 2000);
      });
    });
  }

  // 3. Move-In Cost Calculator (payments.html)
  const roomTypeSelect = document.getElementById("roomType");
  const roommatesSelect = document.getElementById("roommates");
  if (roomTypeSelect && roommatesSelect) {
    const updateCalculator = () => {
      const isBedsitter = roomTypeSelect.value === "bedsitter";
      const rent = isBedsitter ? 6000 : 3000;
      const rentDeposit = isBedsitter ? 6000 : 3000;
      const elecDeposit = 250;

      // Sharing allowed for bedsitters (min 2 students)
      roommatesSelect.disabled = !isBedsitter;
      const people = isBedsitter ? parseInt(roommatesSelect.value, 10) : 1;

      const totalMoveIn = rent + rentDeposit + elecDeposit;
      const perStudent = Math.ceil(totalMoveIn / people);
      const rentPerStudent = Math.ceil(rent / people);

      document.getElementById("calcRent").textContent = `KSh ${rent.toLocaleString()}`;
      document.getElementById("calcDeposit").textContent = `KSh ${rentDeposit.toLocaleString()}`;
      document.getElementById("calcTotal").textContent = `KSh ${totalMoveIn.toLocaleString()}`;
      document.getElementById("calcPerStudent").textContent =
        people > 1
          ? `KSh ${perStudent.toLocaleString()} (Rent only: KSh ${rentPerStudent.toLocaleString()}/mo)`
          : `KSh ${perStudent.toLocaleString()}`;
    };

    roomTypeSelect.addEventListener("change", updateCalculator);
    roommatesSelect.addEventListener("change", updateCalculator);
    updateCalculator();
  }
  // 4. Image Lightbox Modal (services.html)
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const modalClose = document.getElementById("modalClose");
  const galleryImages = document.querySelectorAll(".gallery-img");

  if (modal && modalImg && galleryImages.length > 0) {
    galleryImages.forEach((img) => {
      img.addEventListener("click", () => {
        modal.classList.add("open");
        modalImg.src = img.src;
        modalImg.alt = img.alt;
      });
    });

    const closeModal = () => modal.classList.remove("open");
    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // 5. Contact Form Submission (contact.html)
  const inquiryForm = document.getElementById("inquiryForm");
  const formStatus = document.getElementById("formStatus");
  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("studentName").value.trim();
      const room = document.getElementById("inquiryRoom").value;
      const message = document.getElementById("inquiryMsg").value.trim();

      const waText = encodeURIComponent(
        `Hello Jonah, my name is ${name}. I am a student inquiring about a ${room} at Wagi Apartments. ${message}`
      );
      const waLink = `https://wa.me/254799374600?text=${waText}`;

      formStatus.innerHTML = `
        <div class="highlight-box" style="margin-top: 1rem;">
          <strong>Thank you, ${name}!</strong> Your inquiry is ready.
          <br><br>
          <a href="${waLink}" target="_blank" class="btn btn-primary">Send on WhatsApp (0799 374 600)</a>
        </div>
      `;
      inquiryForm.reset();
    });
  }
});