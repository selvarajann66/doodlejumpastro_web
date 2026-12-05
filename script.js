const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const toast = document.getElementById("toast");
const apkDownload = document.getElementById("apkDownload");
const downloadHint = document.getElementById("downloadHint");

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

siteNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

apkDownload.addEventListener("click", async (event) => {
  event.preventDefault();
  try {
    const response = await fetch(apkDownload.getAttribute("href"), { method: "HEAD", cache: "no-store" });
    if (response.ok) {
      const link = document.createElement("a");
      link.href = apkDownload.href;
      link.download = "DoodleJumpAstro.apk";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      showToast("The APK has not been added yet. See README.md to add your signed APK.");
    }
  } catch {
    showToast("Add your signed APK to the downloads folder before publishing the website.");
  }
});

downloadHint.textContent = "Android APK · Add your signed APK to /downloads/DoodleJumpAstro.apk before publishing.";
