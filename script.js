const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');


if (bar) {
     bar.addEventListener('click', () => {
          nav.classList.add('active');
     })
}

if (close) {
     close.addEventListener('click', () => {
          nav.classList.remove('active');
     })
}



const addCartButtons = document.querySelectorAll("#dog");
addCartButtons.forEach(button => {
     button.addEventListener("click", event => {
          const pro = event.target.closest(".pro");
          addToCart(pro);
     });
});




const cartContent = document.querySelector(".carts");
const addToCart = pro => {
     const productImgSrc = pro.querySelector("img").src;
     const productTitle = pro.querySelector(".title").textContent;
     const productCompany = pro.querySelector(".company").textContent;
     const productPrice = pro.querySelector(".price").textContent;

};

const cartBox = document.createElement("div");
cartBox.classList.add("cart-box");
cartBox.innerHTML = `
 <tbody>
                    <tr>
                         <td><a href="#"><i class='bx bxs-x-circle'></i></a></td>
                         <td><img src="${productImgSrc}"></td>
                         <td>"${productTitle}"</td>
                         <td>${productPrice}</td>
                         <td><input type="number" value="1"></td>
                         <td>${productPrice}</td>
                    </tr>
                    
               </tbody>
`


