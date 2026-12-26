// Stage Fear to Stage Power: copy buttons and the mobile registration bar.
// Everything else on the page (links, FAQ, WhatsApp) works without JavaScript.
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  // --- Copy buttons -------------------------------------------------------
  var toast = document.getElementById("toast");
  var toastTimer;

  function say(message) {
    toast.textContent = message;
    toast.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("on");
    }, 2600);
  }

  // For older browsers and in-app browsers without the modern clipboard.
  function copyOldWay(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.readOnly = true;
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(field);
    field.select();
    field.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    field.remove();
    return ok;
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return copyOldWay(text);
    }
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", async function () {
      var number = button.dataset.copy;
      var ok = await copy(number);
      button.focus();
      say(ok ? number + " কপি হয়েছে" : "কপি করা যায়নি। নম্বরটি চেপে ধরে কপি করুন: " + number);
    });
  });

  // --- Mobile registration bar --------------------------------------------
  // Shown while scrolling, hidden when a registration button or the payment steps are already on screen.
  var bar = document.getElementById("sticky");
  var hideFor = [document.getElementById("hero-actions"), document.getElementById("register")];
  if (!("IntersectionObserver" in window)) {
    bar.classList.add("on");
    return;
  }
  var visible = new Set();
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    bar.classList.toggle("on", visible.size === 0);
  });
  hideFor.forEach(function (el) {
    observer.observe(el);
  });
})();
