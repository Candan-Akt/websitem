window.onload = function() {

  /* NAVBAR SCROLL */
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY>50));

  /* MOBIL MENU */
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.querySelector('.navbar ul');
  menuToggle.addEventListener('click', ()=> navMenu.classList.toggle('active'));

  /* YUKARI ÇIK */
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", ()=> backToTop.style.display = window.scrollY>100 ? "block" : "none");
  backToTop.addEventListener("click", ()=> window.scrollTo({top:0, left:0, behavior:"smooth"}));

  /* PROJE & BLOG MODAL */
  const projects = document.querySelectorAll('.project');
  const modal = document.getElementById('previewModal');
  const modalImg = document.getElementById('previewImg');
  const caption = document.getElementById('caption');
  const closeBtn = document.getElementById('closeBtn');

  projects.forEach(p=>{
    p.addEventListener('click',()=>{
      modal.style.display="block";
      modalImg.style.display="block";
      modalImg.src=p.querySelector('img').src;
      caption.innerHTML=`<p>${p.querySelector('h3').textContent}</p>`;
    });
  });

  document.querySelectorAll('.readMore').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const blogPosts = {
        1:{title:"Web Tasarımında Renk Kullanımı", content:"Renkler, kullanıcıların siteyi algılayışını doğrudan etkiler."},
        2:{title:"Responsive Tasarım Nedir?", content:"Responsive tasarım, web sitelerinin tüm ekran boyutlarına uyumlu olmasını sağlar."},
        3:{title:"CSS Animasyonlarının Gücü", content:"CSS animasyonları web sitelerine canlılık katar."}
      };
      const post = blogPosts[btn.dataset.id];
      modal.style.display="block";
      modalImg.style.display="none";
      caption.innerHTML=`<h2>${post.title}</h2><p>${post.content}</p>`;
    });
  });

  closeBtn.addEventListener('click', ()=> modal.style.display='none');
  modal.addEventListener('click', e=>{ if(e.target===modal) modal.style.display='none'; });

  /* ÜYELİK SİSTEMİ */
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const signupBtn = document.getElementById('signupBtn');
  const loginBtn = document.getElementById('loginBtn');
  const authMessage = document.getElementById('authMessage');

  signupBtn.addEventListener('click', ()=>{
    const u=usernameInput.value.trim(), p=passwordInput.value.trim();
    if(!u||!p){ authMessage.textContent="Lütfen kullanıcı adı ve şifre girin!"; authMessage.style.color="red"; return;}
    localStorage.setItem('user_'+u,p);
    authMessage.textContent="Üyelik başarılı! Giriş yapabilirsiniz."; authMessage.style.color="green";
  });

  loginBtn.addEventListener('click', ()=>{
    const u=usernameInput.value.trim(), p=passwordInput.value.trim();
    const saved=localStorage.getItem('user_'+u);
    if(saved&&saved===p){ authMessage.textContent=`Hoş geldin, ${u}!`; authMessage.style.color="green"; }
    else{ authMessage.textContent="Kullanıcı adı veya şifre yanlış!"; authMessage.style.color="red"; }
  });

  /* SEPET SİSTEMİ */
  let cart = [];
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");
  const cartCount = document.getElementById("cartCount");
  const slideCart = document.getElementById("slideCart");
  const cartIcon = document.getElementById("cartIcon");
  const closeCart = document.getElementById("closeCart");

  cartIcon.addEventListener("click", ()=> slideCart.classList.add("active"));
  closeCart.addEventListener("click", ()=> slideCart.classList.remove("active"));

  document.querySelectorAll(".addToCart").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      cart.push({name:btn.dataset.name, price:Number(btn.dataset.price)});
      updateCart();
    });
  });

  function updateCart(){
    cartItems.innerHTML="";
    let total=0;
    cart.forEach((item,index)=>{
      total+=item.price;
      const li=document.createElement("li");
      li.innerHTML=`${item.name} - ${item.price}₺ <button class="removeItem" data-index="${index}">Sil</button>`;
      cartItems.appendChild(li);
    });
    totalPrice.textContent=total.toFixed(2);
    cartCount.textContent=cart.length;

    document.querySelectorAll(".removeItem").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        cart.splice(btn.dataset.index,1);
        updateCart();
      });
    });
  }

};
