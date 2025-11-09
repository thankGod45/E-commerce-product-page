let hamburger = document.querySelector(".hamburger");
let navBar = document.querySelector("ul");
let closeBar = document.querySelector(".close-icon");
let cartItems = document.querySelector("#cart-items");
let cart = document.querySelector(".icon-cart");
const minus = document.querySelector(".fa-minus");
const plus = document.querySelector(".fa-plus");
const btn = document.querySelector("button");
let display = document.querySelector("#display");
const cartDetails = document.querySelector("#products");
let count = document.querySelector("sup");
let empty = document.querySelector(".empty")
count.innerHTML = "";
display.innerHTML = 0;
let isAdded = false;

// Function to update display and span

hamburger.addEventListener("click", () => {
  navBar.style.display = "flex";
  cartItems.style.display = "none";
  document.body.classList.add('no-scroll')
});
closeBar.addEventListener("click", () => {
  navBar.style.display = "none";
  document.body.classList.remove('no-scroll')
});

cart.addEventListener("click", () => {
  cartItems.style.display =
    cartItems.style.display == "block" ? "none" : "block";
});

function updateCart() {
  display.innerHTML = Math.max(0, parseInt(display.innerHTML) || 0);
  let span = document.querySelector("#spa-dis");
  if (span) {
    span.innerHTML = display.textContent;
  }
  // count.style.display = "initial";
  count.innerHTML = display.textContent;
  let p2 = document.querySelector(".p2");
  if (p2) {
    let price = 125.0;
    let totalPrice = price * parseInt(display.textContent);
    p2.innerHTML = `$125.00 x <span id="spa-dis">${display.textContent
      }</span> <span class="total-p">$${totalPrice.toFixed(2)}</span>`;
  }
}
btn.addEventListener("click", () => {
  if (!isAdded) {
    empty.style.display = "none";
    count.style.display = "initial";
    isAdded = true;
    if (display.innerText == 0) {
      display.innerHTML = 1;
    } else {
      display.innerText = display.innerHTML;
    }
    carts();
    updateCart();

  }
});

// Move plus/minus event listeners here so they're not added multiple times
plus.addEventListener("click", () => {
  display.textContent++;
  updateCart();
});
minus.addEventListener("click", () => {
  display.textContent--;
  updateCart();
  if (display.textContent < "1") {
    cartDetails.innerHTML = "";
    document.querySelector(".empty").style.display = "block";
    count.innerText = "";
  }
});

function carts() {
  // if (isAdded) return
  let price = 125.0;
  let totalPrice = price * parseFloat(display.textContent);
  const cartProducts = document.createElement("div");
  cartProducts.classList.add("cart-product1");
  cartProducts.innerHTML = ` 
    <div class="cart-pro">
      <img src="./images/image-product-1-thumbnail.jpg" class="cart-img" alt="">
      <div>
        <p>Fall Limited Edition Sneakers</p>
       <p class="p2">$125.00 x <span id="spa-dis">${display.textContent
    }</span> <span class="total-p">$${totalPrice.toFixed(2)}</span></p>
      </div>
      <img src="./images/icon-delete.svg" class="delete-btn" alt=""> 
    </div>
    <button class="check-btn">Checkout</button>`;
  cartDetails.appendChild(cartProducts);

  const delBtn = document.querySelector(".delete-btn");
  if (delBtn) {
    delBtn.addEventListener("click", () => {
      cartProducts.remove();
      document.querySelector(".empty").style.display = "block";
      display.innerHTML = 0;
      count.innerHTML = 0;
      count.style.display = "none";
      return isAdded = false
    });
  }
  const chkBtn = document.querySelector(".check-btn");
  if (chkBtn) {
    chkBtn.addEventListener("click", () => {
      cartProducts.remove();
      document.querySelector(".empty").style.display = "block";
      cartItems.style.display = "none";
      display.innerHTML = 0;
      count.style.display = "none";
      count.innerText = "";
      return isAdded = false
    });
  }
}

// previous and next images
let view = true

const imgs = [
  "images/image-product-1.jpg",
  "images/image-product-2.jpg",
  "images/image-product-3.jpg",
  "images/image-product-4.jpg"
]
const next = document.querySelector(".next")
const previous = document.querySelector(".previous")

let index = 0
const viewer = document.getElementById("img-1")

next.addEventListener("click", () => {
  index = (index + 1) % imgs.length;
  viewer.src = imgs[index]
  // modula()
})

previous.addEventListener("click", () => {
  if (index > 0) {
    index = index - 1
    viewer.src = imgs[index]
    // modula()
  }
})

const thumbnails = document.querySelectorAll(".thumb-img")
thumbnails.forEach(x => {
  x.addEventListener("click", () => {
    viewer.src = x.dataset.img
    thumbnails.forEach(t =>{t.classList.remove('selected')})
      x.classList.add('selected')

  })
})

// modula

let overlay = document.getElementById("overlay")
let lightBox = document.querySelector(".light-box")

function modula() {
  if (window.innerWidth >= 768) {
    viewer.addEventListener("click", () => {
      overlay.style.display = "block"
     lightBox.style.display = "block"
     window.scrollTo({bottom : 0, behavior : 'smooth'})
    })

    const mainImg = document.querySelector(".light-img")
    const imgs = [
      "/images/image-product-1.jpg",
      "/images/image-product-2.jpg",
      "/images/image-product-3.jpg",
      "/images/image-product-4.jpg"
    ]
    let index = 0
    const next = document.querySelector(".right")
    const prev = document.querySelector(".prev")
    next.addEventListener("click", () =>{
    index = (index + 1) % imgs.length
    mainImg.src = imgs[index]
      thumbnailss.forEach(x =>{x.classList.remove("selected")})
       active.forEach(u => {u.classList.remove("active")})
    })
    prev .addEventListener("click", ()=>{
      if (index > 0) {
        index = (index -1) % imgs.length
        mainImg.src = imgs[index]
        thumbnailss.forEach(y =>{y.classList.remove("selected")})
        active.forEach(o => {o.classList.remove("active")})
      }
    })

    const thumbnailss = document.querySelectorAll(".thumb-img1")
    const active = document.querySelectorAll(".img-con")
    thumbnailss.forEach(thumb =>{
       thumb.addEventListener("click", ()=>{
        mainImg.src = thumb.dataset.img
        thumbnailss.forEach(thumb2 =>{thumb2.classList.remove("selected")})
        thumb.classList.add("selected")
        active.forEach(w =>{
          w.addEventListener("click", ()=>{
            active.forEach(v =>{v.classList.remove("active")})
            w.classList.add("active")
          })
        })
      })
    })

    const clear = document.querySelector(".fa-close")
    clear.addEventListener("click", ()=>{
      overlay.style.display = "none"
     lightBox.style.display = "none"
    })

  }
  
}
modula()

