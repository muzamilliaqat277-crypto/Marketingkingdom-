<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MARKETING KINGDOM - Muzamil</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:Arial}
body{background:#0f0f0f;color:white;padding:15px}
.header{text-align:center;padding:20px 0}
.header h1{font-size:28px;color:#f5c518}
.header p{color:#aaa;margin-top:5px}
.nav{display:flex;gap:8px;justify-content:center;margin:15px 0;flex-wrap:wrap}
.nav button{background:#222;color:white;border:1px solid #333;padding:10px 18px;border-radius:20px;cursor:pointer}
.card{background:#1c1c1c;padding:15px;border-radius:12px;margin:10px 0;border:1px solid #333}
.card h3{color:#f5c518}
.card p{color:#bbb;font-size:14px;margin:6px 0}
.card button{background:#f5c518;border:none;padding:10px 15px;border-radius:8px;font-weight:bold;cursor:pointer;width:100%;margin-top:8px}
input{width:100%;padding:12px;margin:8px 0;border-radius:8px;border:1px solid #333;background:#222;color:white}
.btn{background:#f5c518;border:none;padding:12px;border-radius:8px;font-weight:bold;cursor:pointer;width:100%}
.btn-green{background:#25D366;border:none;padding:12px;border-radius:8px;font-weight:bold;cursor:pointer;width:100%;margin-top:10px}
.small{font-size:13px;color:#aaa;text-align:center;margin-top:10px}
</style>
</head>
<body>

<div class="header">
<h1>MARKETING KINGDOM</h1>
<p>By Muzamil - Premium Dropshipping Store</p>
</div>

<div class="nav">
<button onclick="showHome()">Home</button>
<button onclick="showRegister()">Join Us</button>
<button onclick="showLogin()">Login</button>
<button onclick="showDashboard()">Dashboard</button>
<button onclick="openWhatsApp()">WhatsApp</button>
</div>

<!-- HOME PAGE -->
<div id="page-home">
<div class="card"><h3>👕 Premium T-Shirt - Rs 1,499</h3><p>Best Quality Cotton - Free Delivery</p><button onclick="orderNow('Premium T-Shirt - Rs 1499')">Order Now</button></div>
<div class="card"><h3>🧥 Premium Hoodie - Rs 2,999</h3><p>Warm & Stylish - Free Delivery</p><button onclick="orderNow('Premium Hoodie - Rs 2999')">Order Now</button></div>
<div class="card"><h3>⌚ Smart Watch - Rs 4,999</h3><p>Latest Model - Cash on Delivery</p><button onclick="orderNow('Smart Watch - Rs 4999')">Order Now</button></div>
</div>

<!-- JOIN US / REGISTER PAGE -->
<div id="page-register" style="display:none">
<div class="card"><h3>Join Us - Register</h3>
<input id="reg-name" placeholder="Apna Naam Likhein">
<input id="reg-phone" placeholder="Mobile Number - 03xx xxxxxxx">
<input id="reg-pass" type="password" placeholder="Password">
<button class="btn" onclick="doRegister()">Register Karo</button>
<p class="small">Register ke baad Login karo</p>
</div>
</div>

<!-- LOGIN PAGE -->
<div id="page-login" style="display:none">
<div class="card"><h3>Login</h3>
<input id="login-phone" placeholder="Mobile Number">
<input id="login-pass" type="password" placeholder="Password">
<button class="btn" onclick="doLogin()">Login Karo</button>
</div>
</div>

<!-- DASHBOARD PAGE -->
<div id="page-dashboard" style="display:none">
<div class="card"><h3>Welcome to Dashboard</h3>
<p id="dash-text">Pehle Login Karo</p>
<input id="msg-box" placeholder="Apna Message Likhein...">
<button class="btn" onclick="sendMessage()">Message Bhejo</button>
<button class="btn-green" onclick="openWhatsApp()">WhatsApp Pe Message Karo</button>
</div>
</div>

<script>
var MY_WHATSAPP = "923108536104";

function hideAll(){
  document.getElementById('page-home').style.display = 'none';
  document.getElementById('page-register').style.display = 'none';
  document.getElementById('page-login').style.display = 'none';
  document.getElementById('page-dashboard').style.display = 'none';
}
function showHome(){ hideAll(); document.getElementById('page-home').style.display = 'block'; window.scrollTo(0,0); }
function showRegister(){ hideAll(); document.getElementById('page-register').style.display = 'block'; window.scrollTo(0,0); }
function showLogin(){ hideAll(); document.getElementById('page-login').style.display = 'block'; window.scrollTo(0,0); }
function showDashboard(){ hideAll(); document.getElementById('page-dashboard').style.display = 'block'; window.scrollTo(0,0); }

function doRegister(){
  var name = document.getElementById('reg-name').value;
  var phone = document.getElementById('reg-phone').value;
  var pass = document.getElementById('reg-pass').value;
  if(name === "" || phone === "" || pass === ""){ alert("Bhai, teeno khane bharo!"); return; }
  localStorage.setItem('mk_name', name);
  localStorage.setItem('mk_phone', phone);
  localStorage.setItem('mk_pass', pass);
  alert("Mubarak ho " + name + "! Register Ho Gaya. Ab Login Karo.");
  showLogin();
}

function doLogin(){
  var phone = document.getElementById('login-phone').value;
  var pass = document.getElementById('login-pass').value;
  var savedPhone = localStorage.getItem('mk_phone');
  var savedPass = localStorage.getItem('mk_pass');
  var savedName = localStorage.getItem('mk_name');
  if(phone === savedPhone && pass === savedPass){
    alert("Welcome Back " + savedName + "!");
    document.getElementById('dash-text').innerText = "Assalam-o-Alaikum " + savedName + " - Aap Login Ho Gaye Ho.";
    showDashboard();
  } else {
    alert("Number ya Password Ghalat Hai. Pehle Register Karo.");
  }
}

function orderNow(product){
  var text = "Assalam-o-Alaikum, Mujhe Order Karna Hai: " + product;
  window.open("https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent(text), "_blank");
}

function sendMessage(){
  var msg = document.getElementById('msg-box').value;
  if(msg === ""){ alert("Pehle Message Likho!"); return; }
  var name = localStorage.getItem('mk_name') || "New Customer";
  var text = "New Message From Website - Name: " + name + " - Message: " + msg;
  window.open("https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent(text), "_blank");
  alert("Message WhatsApp Pe Khul Gaya Hai - Ab Hara Teer Dabao!");
}

function openWhatsApp(){
  window.open("https://wa.me/" + MY_WHATSAPP + "?text=" + encodeURIComponent("Assalam-o-Alaikum Muzamil Bhai, Mujhe MARKETING KINGDOM Se Baat Karni Hai"), "_blank");
}
</script>

</body>
</html>