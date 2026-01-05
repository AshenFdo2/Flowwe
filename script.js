const PASS = "12345678";

let ads = JSON.parse(localStorage.getItem("ads") || "[]");

function login(){
  let p = document.getElementById("password").value;
  if(p === PASS){
    document.getElementById("loginBox").style.display="none";
    document.getElementById("panel").style.display="block";
  } else alert("Wrong Password!");
}

function addAd(){
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;
  let cat  = document.getElementById("category").value;
  let imgFile = document.getElementById("image").files[0];
  if(!imgFile){ alert("Please upload an image"); return; }

  let reader = new FileReader();
  reader.onload = function(e){
    ads.push({title,desc,cat,img:e.target.result});
    localStorage.setItem("ads",JSON.stringify(ads));
    alert("Ad Published!");
  };
  reader.readAsDataURL(imgFile);
}

function loadAds(){
  let box=document.getElementById("ads");
  if(!box) return;

  let search=document.getElementById("search").value?.toLowerCase() || "";
  let filter=document.getElementById("filter").value;

  box.innerHTML="";

  ads.forEach(a=>{
    if((filter==="all" || a.cat===filter) &&
        (a.title.toLowerCase().includes(search) || a.desc.toLowerCase().includes(search))){

      box.innerHTML+=`
      <div class="ad">
        <img src="${a.img}">
        <h3>${a.title}</h3>
        <p>${a.desc}</p>
        <small>${a.cat}</small>
      </div>`;
    }
  });
}

setInterval(loadAds,500);
