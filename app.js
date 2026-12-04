let DB = JSON.parse(localStorage.getItem('MK_DB')||'{"users":[],"ads":[],"settings":{"approval":"on","adminPass":"Muzamil@117","adminPhone":"03108526104"}}');
function save(){localStorage.setItem('MK_DB',JSON.stringify(DB))}
function show(id){['home','register','login','dashboard','watch','team','wallet'].forEach(x=>{let e=document.getElementById(x); if(e) e.classList.add('hidden')}); let t=document.getElementById(id); if(t) t.classList.remove('hidden'); if(id=='watch') renderAds(); if(id=='team') renderTeam(); if(id=='wallet') renderWallet();}
function copyLink(id){let e=document.getElementById(id); e.select(); document.execCommand('copy'); alert('Link Copy Ho Gaya!')}
function doRegister(){
 let name=document.getElementById('rName').value, phone=document.getElementById('rPhone').value, pass=document.getElementById('rPass').value, ref=document.getElementById('rRef').value, side=document.getElementById('rSide').value;
 if(!name||!phone||!pass) return document.getElementById('rMsg').innerText='Sab Bharo!';
 if(DB.users.find(u=>u.phone==phone)) return document.getElementById('rMsg').innerText='Ye Number Pehle Se Hai!';
 let dp='https://via.placeholder.com/60';
 let f=document.getElementById('rDP').files[0]; if(f){let r=new FileReader(); r.onload=e=>{finishReg(name,phone,pass,ref,side,e.target.result)}; r.readAsDataURL(f);} else finishReg(name,phone,pass,ref,side,dp);
}
function finishReg(name,phone,pass,ref,side,dp){
 let status = DB.settings.approval=='on' ? 'pending' : 'active';
 DB.users.push({name,phone,pass,ref:ref||'',side,dp,wallet:0,left:0,right:0,status,history:[]}); save();
 if(ref){let p=DB.users.find(u=>u.phone==ref||u.name==ref); if(p){ if(side=='left') p.left++; else p.right++; save();}}
 document.getElementById('rMsg').innerText = status=='pending' ? 'Register Ho Gaya! Admin Approval Ka Wait Karo.' : 'Register Ho Gaya! Ab Login Karo.';
}
function doLogin(){
 let phone=document.getElementById('lPhone').value, pass=document.getElementById('lPass').value;
 let u=DB.users.find(x=>x.phone==phone && x.pass==pass);
 if(!u) return document.getElementById('lMsg').innerText='Number ya Password Galat!';
 if(u.status=='pending') return document.getElementById('lMsg').innerText='Abhi Approval Nahi Mila, Admin Ka Wait Karo.';
 if(u.status=='banned') return document.getElementById('lMsg').innerText='Tumhari ID Banned Hai!';
 localStorage.setItem('MK_CURRENT',phone); loadDashboard(u);
}
function loadDashboard(u){
 show('dashboard'); document.getElementById('uName').innerText=u.name; document.getElementById('uPhone').innerText=u.phone; document.getElementById('uWallet').innerText='Rs. '+u.wallet; document.getElementById('uLeft').innerText=u.left; document.getElementById('uRight').innerText=u.right; document.getElementById('uStatus').innerText='Status: '+u.status; document.getElementById('uDP').src=u.dp;
 let base=location.origin+location.pathname+'?ref='+u.phone;
 document.getElementById('linkLeft').value=base+'&side=left'; document.getElementById('linkRight').value=base+'&side=right';
}
function changeDP(){let f=document.getElementById('newDP').files[0]; if(!f) return alert('Photo Select Karo'); let r=new FileReader(); r.onload=e=>{let ph=localStorage.getItem('MK_CURRENT'); let u=DB.users.find(x=>x.phone==ph); u.dp=e.target.result; save(); document.getElementById('uDP').src=e.target.result; alert('DP Change Ho Gayi!')}; r.readAsDataURL(f);}
function logout(){localStorage.removeItem('MK_CURRENT'); location.reload();}
function renderAds(){
 let box=document.getElementById('adsList'); if(!box) return;
 if(DB.ads.length==0){ DB.ads=[{platform:'YouTube',title:'YouTube Video Dekho',link:'https://youtube.com',reward:10,time:30},{platform:'Facebook',title:'Facebook Video Dekho',link:'https://facebook.com',reward:10,time:30},{platform:'Instagram',title:'Instagram Reel Dekho',link:'https://instagram.com',reward:10,time:30},{platform:'TikTok',title:'TikTok Video Dekho',link:'https://tiktok.com',reward:10,time:30}]; save();}
 box.innerHTML=DB.ads.map((a,i)=>`<div class="ad-box"><b>${a.platform} - ${a.title}</b><br>Reward: Rs.${a.reward} | Time: ${a.time} Sec<br><button onclick="watchAd(${i})">Ad Dekho</button> <span id="timer${i}"></span></div>`).join('');
}
function watchAd(i){
 let a=DB.ads[i]; window.open(a.link,'_blank');
 let sec=a.time; let el=document.getElementById('timer'+i);
 let iv=setInterval(()=>{ el.innerText='Wait: '+sec+' sec'; sec--; if(sec<0){clearInterval(iv); claimAd(i);}},1000);
}
function claimAd(i){
 let ph=localStorage.getItem('MK_CURRENT'); if(!ph) return alert('Pehle Login Karo!');
 let u=DB.users.find(x=>x.phone==ph); let a=DB.ads[i]; u.wallet+=a.reward; u.history.push('Ad: +Rs.'+a.reward+' - '+a.platform); save(); document.getElementById('adMsg').innerText='Mubarak! Rs.'+a.reward+' Wallet Me Aa Gaya!'; loadDashboard(u);
}
function renderTeam(){let ph=localStorage.getItem('MK_CURRENT'); let me=DB.users.find(x=>x.phone==ph); if(!me) return; document.getElementById('teamList').innerHTML=DB.users.filter(u=>u.ref==ph).map(u=>`<p>${u.name} - ${u.phone} - ${u.side} - ${u.status}</p>`).join('')||'Abhi Koi Team Nahi';}
function renderWallet(){let ph=localStorage.getItem('MK_CURRENT'); let u=DB.users.find(x=>x.phone==ph); document.getElementById('walletList').innerHTML=u.history.join('<br>')||'Koi History Nahi';}
function requestWithdraw(){alert('Withdraw Request Admin Ko Chali Gayi!');}
function adminLogin(){
 let ph=document.getElementById('aPhone').value, ps=document.getElementById('aPass').value;
 if(ph==DB.settings.adminPhone && ps==DB.settings.adminPass){document.getElementById('aLogin').classList.add('hidden'); document.getElementById('aPanel').classList.remove('hidden'); renderAdmin();} else document.getElementById('aMsg').innerText='Galat Admin Login!';
}
function saveSetting(){DB.settings.approval=document.getElementById('approvalToggle').value; save(); alert('Setting Save Ho Gayi!');}
function changeAdminPass(){let v=document.getElementById('newAdminPass').value; if(!v) return alert('Password Likho'); DB.settings.adminPass=v; save(); alert('Admin Password Change Ho Gaya! Naya: '+v);}
function changeAdminPhone(){let v=document.getElementById('newAdminPhone').value; if(!v) return alert('Number Likho'); DB.settings.adminPhone=v; save(); alert('Admin Number Change Ho Gaya! Naya: '+v);}
function addAd(){DB.ads.push({platform:document.getElementById('adPlatform').value,title:document.getElementById('adTitle').value,link:document.getElementById('adLink').value,reward:+document.getElementById('adReward').value||10,time:+document.getElementById('adTime').value||30}); save(); renderAdmin(); alert('Ad Add Ho Gaya!');}
function renderAdmin(){
 document.getElementById('approvalToggle').value=DB.settings.approval;
 document.getElementById('adListAdmin').innerHTML=DB.ads.map((a,i)=>`<p>${a.platform} - ${a.title} - Rs.${a.reward} <button onclick="delAd(${i})">Delete</button></p>`).join('');
 document.getElementById('allUsers').innerHTML=DB.users.map((u,i)=>`<div style="border:1px solid #555;padding:10px;margin:6px;border-radius:8px"><b>${u.name}</b> - ${u.phone} - ${u.status} - Wallet: Rs.${u.wallet}<br><input id="un${i}" value="${u.name}" placeholder="Naya Username"><input id="up${i}" value="${u.pass}" placeholder="Naya Password"><br><button onclick="updateUser(${i})">Username/Password Change</button><button onclick="toggleUser(${i})">Active / Ban</button><button onclick="approveUser(${i})">Approve</button><br><input id="w${i}" type="number" placeholder="Amount"><button onclick="addWallet(${i})">Wallet + Add</button><button onclick="subWallet(${i})">Wallet - Subtract</button></div>`).join('')||'Koi User Nahi';
}
function delAd(i){DB.ads.splice(i,1); save(); renderAdmin();}
function updateUser(i){DB.users[i].name=document.getElementById('un'+i).value; DB.users[i].pass=document.getElementById('up'+i).value; save(); renderAdmin(); alert('Change Ho Gaya!');}
function toggleUser(i){DB.users[i].status=DB.users[i].status=='banned'?'active':'banned'; save(); renderAdmin();}
function approveUser(i){DB.users[i].status='active'; save(); renderAdmin();}
function addWallet(i){let amt=+document.getElementById('w'+i).value||0; DB.users[i].wallet+=amt; DB.users[i].history.push('Admin Ne Add Kiya: +Rs.'+amt); save(); renderAdmin();}
function subWallet(i){let amt=+document.getElementById('w'+i).value||0; DB.users[i].wallet-=amt; DB.users[i].history.push('Admin Ne Kam Kiya: -Rs.'+amt); save(); renderAdmin();}
window.onload=()=>{let p=new URLSearchParams(location.search); if(p.get('ref')){let r=document.getElementById('rRef'); if(r) r.value=p.get('ref'); let s=document.getElementById('rSide'); if(s) s.value=p.get('side')||'left'; show('register');}};