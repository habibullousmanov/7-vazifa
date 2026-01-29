// 8) DARK MODE
document.getElementById("darkToggle").onclick = () => {
  document.body.classList.toggle("dark");
};

// 1-4) STRING FUNKSIYALAR
document.getElementById("processText").onclick = () => {
  const text = document.getElementById("textInput").value;

  const cap = text.split(" ").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const noNums = text.replace(/[0-9]/g, "");
  const sumNums = text.split("").filter(c => !isNaN(c) && c !== " ").reduce((s,n)=>s+Number(n),0);
  const longest = text.split(" ").reduce((a,b)=>b.length>a.length?b:a,"");

  document.getElementById("result1").textContent = "Capitalize: " + cap;
  document.getElementById("result2").textContent = "No numbers: " + noNums;
  document.getElementById("result3").textContent = "Sum numbers: " + sumNums;
  document.getElementById("result4").textContent = "Longest word: " + longest;
};

// 5) Object string value UpperCase
document.getElementById("processObject").onclick = () => {
  const obj = { name: "habibullo", city: "toshkent", age: 17 };
  const newObj = {};
  for(let key in obj) {
    newObj[key] = typeof obj[key] === "string" ? obj[key].toUpperCase() : obj[key];
  }
  document.getElementById("objectResult").textContent = JSON.stringify(newObj);
};

// 6) MODAL
const modal = document.getElementById("modal");
document.getElementById("openModal").onclick = () => modal.classList.add("show");
modal.onclick = e => { if(e.target === modal) modal.classList.remove("show"); };

// 7) FORM VALIDATION
document.getElementById("submitForm").onclick = () => {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if(!name || !email) { alert("Maydonlarni to‘ldiring"); return; }
  if(!email.includes("@")) { alert("Email noto‘g‘ri"); return; }

  alert("Form muvaffaqiyatli yuborildi");
};

// 9-10) BOOKS API
const API = "https://book-wqrz.onrender.com/books";
const loading = document.getElementById("loading");
const booksDiv = document.getElementById("books");

document.getElementById("loadBooks").onclick = () => {
  loading.style.display = "block";
  booksDiv.innerHTML = "";

  fetch(API)
    .then(res => res.json())
    .then(data => {
      loading.style.display = "none";
      if(!data || data.length===0){ booksDiv.textContent="Hech qanday kitob topilmadi"; return; }

      data.forEach(book=>{
        const div = document.createElement("div");
        div.classList.add("book");
        div.innerHTML = `<b>${book.title}</b><br>${book.author}`;
        booksDiv.appendChild(div);
      });
    })
    .catch(()=>{ loading.textContent="Server bilan bog‘lanishda xatolik"; });
};
