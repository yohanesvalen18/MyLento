// =========================================================
//  MyLento - Script dashboard siswa
//  Setiap elemen dicek dulu keberadaannya, karena tidak semua
//  halaman memiliki elemen yang sama (mis. #search-btn hanya
//  ada di home.html). Tanpa pengecekan ini script berhenti di
//  tengah jalan dan tombol menu/sidebar tidak berfungsi.
// =========================================================

const body = document.body;
const toggleBtn = document.getElementById("toggle-btn");
const profile = document.querySelector(".header .flex .profile");
const search = document.querySelector(".header .flex .search-form");
const sideBar = document.querySelector(".side-bar");

// ---------- Dark mode ----------
const enableDarkMode = () => {
  toggleBtn?.classList.replace("fa-sun", "fa-moon");
  body.classList.add("dark");
  localStorage.setItem("dark-mode", "enabled");
};

const disableDarkMode = () => {
  toggleBtn?.classList.replace("fa-moon", "fa-sun");
  body.classList.remove("dark");
  localStorage.setItem("dark-mode", "disabled");
};

if (localStorage.getItem("dark-mode") === "enabled") {
  enableDarkMode();
}

if (toggleBtn) {
  toggleBtn.onclick = () => {
    if (body.classList.contains("dark")) {
      disableDarkMode();
    } else {
      enableDarkMode();
    }
  };
}

// ---------- Header: profil, pencarian, sidebar ----------
const userBtn = document.getElementById("user-btn");
if (userBtn && profile) {
  userBtn.onclick = () => {
    profile.classList.toggle("active");
    search?.classList.remove("active");
  };
}

const searchBtn = document.getElementById("search-btn");
if (searchBtn && search) {
  searchBtn.onclick = () => {
    search.classList.toggle("active");
    profile?.classList.remove("active");
  };
}

const menuBtn = document.getElementById("menu-btn");
if (menuBtn && sideBar) {
  menuBtn.onclick = () => {
    sideBar.classList.toggle("active");
    body.classList.toggle("active");
  };
}

const closeBtn = document.getElementById("close-btn");
if (closeBtn && sideBar) {
  closeBtn.onclick = () => {
    sideBar.classList.remove("active");
    body.classList.remove("active");
  };
}

window.addEventListener("scroll", () => {
  profile?.classList.remove("active");
  search?.classList.remove("active");

  if (window.innerWidth < 1200 && sideBar) {
    sideBar.classList.remove("active");
    body.classList.remove("active");
  }
});

// ---------- Saldo koin ----------
// Saldo disimpan di localStorage (diisi dari halaman pembayaran),
// karena project ini belum memakai database.
const coinBalance = parseInt(localStorage.getItem("mylento-coins") || "0", 10);
document.querySelectorAll(".iconscoin p").forEach((el) => {
  el.textContent = coinBalance;
});
document.querySelectorAll("[data-coin-balance]").forEach((el) => {
  el.textContent = coinBalance;
});

// ---------- Pencarian (filter kartu di halaman) ----------
// Mencari teks di dalam setiap .box pada .box-container.
function setupFilter(form) {
  const input = form.querySelector('input[name="search_box"]');
  const boxes = document.querySelectorAll(".box-container .box");
  if (!input || boxes.length === 0) return;

  let emptyMsg = null;

  const runFilter = () => {
    const keyword = input.value.trim().toLowerCase();
    let found = 0;

    boxes.forEach((box) => {
      const match = box.textContent.toLowerCase().includes(keyword);
      box.style.display = match ? "" : "none";
      if (match) found++;
    });

    if (!emptyMsg) {
      emptyMsg = document.createElement("p");
      emptyMsg.className = "empty";
      boxes[0].parentElement.after(emptyMsg);
    }
    emptyMsg.textContent = `Tidak ada hasil untuk "${input.value.trim()}".`;
    emptyMsg.style.display = found === 0 ? "block" : "none";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runFilter();
  });
  input.addEventListener("input", runFilter);
}

document.querySelectorAll(".search-form, .search-tutor").forEach(setupFilter);

// ---------- Notifikasi kecil (pengganti alert) ----------
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ---------- Form kontak ----------
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Pesan telah terkirim! Kami akan segera menghubungi Anda.");
    contactForm.reset();
  });
}

// ---------- Sinkronisasi & Form ubah profil ----------
function loadUserProfile() {
  const savedName = localStorage.getItem("profileName");
  const savedEmail = localStorage.getItem("profileEmail");
  const savedAvatar = localStorage.getItem("profileAvatar");

  if (savedName) {
    document
      .querySelectorAll(
        ".user-name, .header .profile .name, .side-bar .profile .name",
      )
      .forEach((el) => {
        el.textContent = savedName;
      });
    const inputName = document.getElementById("input-name");
    if (inputName) inputName.value = savedName;
  }

  if (savedEmail) {
    const inputEmail = document.getElementById("input-email");
    if (inputEmail) inputEmail.value = savedEmail;
  }

  if (savedAvatar) {
    document
      .querySelectorAll(
        ".user-avatar, .header .profile .image, .side-bar .profile .image",
      )
      .forEach((el) => {
        el.src = savedAvatar;
      });
  }
}

// Jalankan otomatis di setiap halaman
loadUserProfile();

function compressAvatar(file, maxWidth, callback) {
  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      callback(canvas.toDataURL("image/jpeg", 0.7));
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

const updateForm = document.getElementById("update-form");
if (updateForm) {
  updateForm.setAttribute("novalidate", true);

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    const newPass = updateForm.new_pass?.value || "";
    const confirmPass = updateForm.c_pass?.value || "";

    if (newPass && !updateForm.old_pass?.value) {
      showToast("Masukkan password lama terlebih dahulu.", "error");
      return;
    }
    if (newPass !== confirmPass) {
      showToast("Konfirmasi password tidak sama.", "error");
      return;
    }

    const newName = (
      document.getElementById("input-name")?.value ||
      updateForm.name?.value ||
      ""
    ).trim();
    const newEmail = (
      document.getElementById("input-email")?.value ||
      updateForm.email?.value ||
      ""
    ).trim();
    const picInput =
      document.getElementById("input-pic") ||
      updateForm.querySelector('input[type="file"]');

    if (newName) localStorage.setItem("profileName", newName);
    if (newEmail) localStorage.setItem("profileEmail", newEmail);

    const finishUpdate = () => {
      loadUserProfile();
      showToast("Profil berhasil diperbarui!");
      setTimeout(() => {
        window.location.href = "home.html";
      }, 800);
    };

    if (picInput && picInput.files && picInput.files[0]) {
      compressAvatar(picInput.files[0], 300, (compressedDataUrl) => {
        try {
          localStorage.setItem("profileAvatar", compressedDataUrl);
        } catch (err) {
          showToast(
            "Foto terlalu besar, hanya data teks yang disimpan.",
            "error",
          );
        }
        finishUpdate();
      });
    } else {
      finishUpdate();
    }
  };

  updateForm.addEventListener("submit", handleProfileUpdate);
  document
    .getElementById("submit-btn")
    ?.addEventListener("click", handleProfileUpdate);
}

// ---------- Chat ----------
const chatContainer = document.querySelector(".chat-container");
const chatForm = document.getElementById("chat-form");
if (chatContainer && chatForm) {
  const chatInput = chatForm.querySelector(".chat-input");
  const fileInput = document.getElementById("chat-file");

  const addBubble = (text, sender = "user") => {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    const p = document.createElement("p");
    p.textContent = text; // textContent: aman dari HTML injection
    bubble.appendChild(p);
    chatContainer.appendChild(bubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  };

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    addBubble(text);
    chatInput.value = "";
    setTimeout(() => {
      addBubble(
        "Terima kasih, pesan Anda sudah diterima. Mentor akan segera membalas.",
        "bot",
      );
    }, 800);
  });

  document
    .getElementById("attach-btn")
    ?.addEventListener("click", () => fileInput?.click());
  fileInput?.addEventListener("change", () => {
    if (fileInput.files.length > 0) {
      addBubble(`📎 ${fileInput.files[0].name}`);
      fileInput.value = "";
    }
  });
}

// ---------- Ikon koin: klik untuk membeli koin ----------
document.querySelectorAll(".iconscoin").forEach((el) => {
  el.title = "Beli koin";
  el.addEventListener("click", () => {
    window.location.href = "../pembayaran.html";
  });
});
