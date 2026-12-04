// MARKETING KINGDOM - Clean Code - No Error
var MY_WHATSAPP = "923108536104";

function showPage(pageName) {
  var pages = ['home','register','login','dashboard'];
  for (var i = 0; i < pages.length; i++) {
    var el = document.getElementById('page-' + pages[i]);
    if (el) el.classList.remove('active');
    var btn = document.getElementById('btn-' + pages[i]);
    if (btn) btn.classList.remove('active');
  }
  var show = document.getElementById('page-' + pageName);
  if (show) show.classList.add('active');
  var btnActive = document.getElementById('btn-' + pageName);
  if (btnActive) btnActive.classList.add('active');
  window.scrollTo(0,0);
}

function doRegister() {
  var name = document.getElementById('reg-name').value;
  var phone = document.getElementById('reg-phone').value;
  var pass = document.getElementById('reg-pass').value;
  if (name === "" || phone === "" || pass === "") {
    alert("Bhai, teeno khane bharo!");
    return;
  }
  localStorage.setItem('mk_name', name);
  localStorage.setItem('mk_phone', phone);
  localStorage.setItem('mk_pass', pass);
  alert("Mubarak ho " + name + "! Register Ho Gaya. Ab Login Karo.");
  showPage('login');
}

function doLogin() {
  var phone = document.getElementById('login-phone').value;
  var pass = document.getElementById('login-pass').value;
  var savedPhone = localStorage.getItem('mk_phone');
  var savedPass = localStorage.getItem('mk_pass');
  var savedName = localStorage.getItem('mk_name');
  if (phone === savedPhone && pass === savedPass) {
    alert("Welcome Back " + savedName + "!");
    document.getElementById('dash-text').innerText = "Assalam-o-Alaikum " + savedName + " - Aap Login Ho Gaye Ho.";
    showPage('dashboard');
  } else {
    alert("Number ya Password Ghalat Hai. Pehle Register Karo.");
  }
}

function orderNow(product) {
  var text = "Assalam-o-Alaikum, Mujhe Order Karna Hai: " + product;
  var url = "https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

function sendMessage() {
  var msg = document.getElementById('msg-box').value;
  if (msg === "") {
    alert("Pehle Message Likho!");
    return;
  }
  var name = localStorage.getItem('mk_name') || "New Customer";
  var text = "New Message From Website - Name: " + name + " - Message: " + msg;
  var url = "https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
  alert("Message WhatsApp Pe Khul Gaya Hai - Ab Hara Teer Dabao!");
}

function openWhatsApp() {
  var url = "https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent("Assalam-o-Alaikum Muzamil Bhai, Mujhe MARKETING KINGDOM Se Baat Karni Hai");
  window.open(url, "_blank");
}