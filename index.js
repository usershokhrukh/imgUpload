let elMainTop = document.querySelector(".main__top");
const elInput = document.querySelector(".main__input");

elInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  elMainTop = document.querySelector(".main__top");
  const url = URL.createObjectURL(file);
  localStorage.setItem("img", `${url}`)
  elMainTop.innerHTML = `
     <img
          class="main__img"
          src="${url}"
          alt="no-img"
        />
   `;
});
