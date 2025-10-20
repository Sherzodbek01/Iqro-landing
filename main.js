document.addEventListener("DOMContentLoaded", function () {
    const phoneInput = document.getElementById("phone");
  
    phoneInput.addEventListener("input", function (e) {
      let value = e.target.value.replace(/\D/g, ""); // faqat raqamlar
  
      // Boshlanishini doim 998 bilan saqlaymiz
      if (!value.startsWith("998")) {
        value = "998" + value;
      }
  
      // Har doim format +998 (__) ___-__-__ bo'lsin
      let formatted = "+998 (";
  
      // Qavs ichidagi ikki raqam
      if (value.length > 3) formatted += value.slice(3, 5);
      if (value.length <= 5) formatted += "";
      formatted += ") ";
  
      // Keyingi 3 ta raqam
      if (value.length > 5) formatted += value.slice(5, 8);
  
      // Keyingi qismlar
      if (value.length > 8) formatted += "-" + value.slice(8, 10);
      if (value.length > 10) formatted += "-" + value.slice(10, 12);
  
      e.target.value = formatted;
    });
  
    // Fokus berganda kursorni qavs ichiga qo'yish
    phoneInput.addEventListener("focus", function () {
      if (phoneInput.value === "") {
        phoneInput.value = "+998 (";
      }
      setTimeout(() => {
        phoneInput.setSelectionRange(6, 6); // kursor qavs ichida
      }, 0);
    });
  });
  
  
  const translations = {
    uz: {
      "top-title": "Farzandingiz kelajagi",
      "top-title1": "siz",
      "main-title": "Uchun juda muhimmi ?",
      "description": "U holda raqamingizni qoldiring biz barcha savollaringizga javob beramiz",
      "send-btn": "Yuborish",
      "address": "Manzil: Andijon shahar Boburshox ko'chasi 86-uy",
      "name-placeholder":"Ismingiz",
    },
    ru: {
      "top-title": "Будущее вашего ребенка",
      "top-title1": "в ваших руках",
      "main-title": "Очень важно для вас?",
      "description": "Оставьте свой номер, и мы ответим на все ваши вопросы",
      "send-btn": "Отправить",
      "address": "Адрес: г. Андижан, улица Бобуршох, дом 86",
      "name-placeholder": "Ваше имя"
    }
  };
  
  // Matnlarni yangilovchi funksiya
  function changeLanguage(lang) {
    document.querySelectorAll("[data-key]").forEach(el => {
      const key = el.getAttribute("data-key");
      if (el.tagName.toLowerCase() === "input") {
        el.placeholder = translations[lang][key];
      } else {
        el.textContent = translations[lang][key];
      }
      el.textContent = translations[lang][key];
    });
  }
  
  // Tugmalarni bosganda ishlashi
  document.getElementById("uz-btn").addEventListener("click", () => changeLanguage("uz"));
  document.getElementById("ru-btn").addEventListener("click", () => changeLanguage("ru"));
  

  document.querySelectorAll('.language').forEach(btn => {
    btn.addEventListener('click', () => {
        // Barcha tugmalardan active class'ni olib tashlaymiz
        document.querySelectorAll('.language').forEach(b => b.classList.remove('active'));

        // Bosilgan tugmaga active class qo‘shamiz
        btn.classList.add('active');

        // Bu joyda til almashtirish funksiyasini chaqirishing mumkin
        // changeLanguage(btn.id);
    });
});


// document.addEventListener("DOMContentLoaded", function () {
  
//     document.getElementById("send-btn").addEventListener("click", function () {
//       const nameInput = document.querySelector("input[placeholder='Ismingiz']");
//       const phoneInput = document.getElementById("phone");
  
//       const name = nameInput.value.trim();
//       const phone = phoneInput.value.trim();
  
//       // Faqat harflar tekshiruvi (lotin va kirill harflari, bo‘sh joylar bilan)
//       const nameRegex = /^[a-zA-Zа-яА-ЯёЁ\s']+$/;
  
//       if (!name || !nameRegex.test(name)) {
//         alert("Iltimos, ismingizni to‘g‘ri kiriting (faqat harflar).");
//         return;
//       }
  
//       if (phone.length < 19) { 
//         alert("Telefon raqamni to‘liq kiriting.");
//         return;
//       }
  
//       // Telegram API'ga yuborish
//       const token = "8247895520:AAEiUUW5Ykf7a_-bPB9lz6sDVcm4Kkni1D0";
//       const chatId = "-4937528453"; // bu yerga guruh chat id yoz
//       const message = `Yangi foydalanuvchi:\nIsm: ${name}\nTelefon: ${phone}`;
  
//       fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ chat_id: chatId, text: message })
//       })
//       .then(response => {
//         if (response.ok) {
//           alert("Xabar muvaffaqiyatli yuborildi!");
//           nameInput.value = "";
//           phoneInput.value = "";
//         } else {
//           alert("Xabar yuborishda xatolik yuz berdi.");
//         }
//       })
//       .catch(() => alert("Xabar yuborishda xatolik yuz berdi."));
//     });
  
//   });
  

document.getElementById("send-btn").addEventListener("click", function () {
  let name = document.getElementById("name-input").value.trim();
  let phone = document.getElementById("phone").value.trim();

  if (!name || !isNaN(name)) {
      alert("Ismingizni to‘g‘ri kiriting!");
      return;
  }

  if (phone.length < 9) {
      alert("Telefon raqamni to‘liq kiriting!");
      return;
  }

  fetch("https://script.google.com/macros/s/AKfycbxYMUE9dV08bXXWfFpMW0xumky3LnH43VgiV2k-bDrdgWPqMa9xO5_uAikSNYNta8lTKg/exec", {
      method: "POST",
      headers: {
          "Content-Type": "application/json"
      },
      body: JSON.stringify({ name: name, phone: phone })
  })
  .then(res => res.json())
  .then(data => {
      alert("Ma'lumot Google Sheets’ga yuborildi ✅");
      document.getElementById("name-input").value = "";
      document.getElementById("phone").value = "";
  })
  .catch(err => {
      alert("Xatolik yuz berdi ❌");
      console.error(err);
  });
});



document.getElementById("send-btn").addEventListener("click", function () {
  let name = document.getElementById("name-input").value.trim();
  let phone = document.getElementById("phone").value.trim();

  if (!name || !isNaN(name)) {
      alert("Ismingizni to‘g‘ri kiriting!");
      return;
  }

  if (phone.length < 19) {
      alert("Telefon raqamni to‘liq kiriting!");
      return;
  }

    fetch("", {
      method: "POST",
      headers: {
          "Content-Type": "application/json"  // ✅ TO‘G‘RI format
      },
      body: JSON.stringify({ name: name, phone: phone })
  })
  .then(res => res.json())
  .then(data => {
      alert("Ма'lumot Google Sheets'gа yuborildi ✅");
      document.getElementById("name-input").value = "";
      document.getElementById("phone").value = "+998 (__) ___ - __ - __";
  })
  .catch(err => {
      alert("Xatolik yuz berdi ❌");
      console.error(err);
  });
});
