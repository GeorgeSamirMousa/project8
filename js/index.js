

var contantname = document.getElementById("fullname");
var contantnumber = document.getElementById("phone-number");
var contantadders = document.getElementById("inputAddress");  
var contantemail = document.getElementById("email")  ;
var contantgroup = document.getElementById("group")  ;
var contantimg = document.getElementById("img")  ;
var contantnote = document.getElementById("note") ; 
var contantfav = document.getElementById("exampleCheck1");  
var contantemerg = document.getElementById("exampleCheck2");  
var contantlist =[]
var contantfavlist=[]
var contantemerglist =[]

if(localStorage.getItem("contantlist")){
    contantlist= JSON.parse(localStorage.getItem("contantlist"))
    display() 
    getfav()
    getemerg()
};


function check(){

}


function add(){
    var usercontant = {
username:contantname.value,
usernumber:contantnumber.value,
useremail:contantemail.value,
useradders:contantadders.value,
usergroup:contantgroup.value,
userimg:contantimg.value,
usernote:contantnote.value,
userfav:contantfav.checked,
useremerg:contantemerg.checked,
    };
    if(usercontant.userfav)
                contantfavlist.push(usercontant)
            if(usercontant.useremerg)
                contantemerglist.push(usercontant)

    contantlist.push(usercontant)
    localStorage.setItem("contantlist",JSON.stringify(contantlist)
    )
display()
getfav()
getemerg()
};
function display(){
    
    
    var card=""   
    for (var i=0; i<contantlist.length; i++){
        
        card+=`
        <div class="contact-card col-12 col-sm-6 p-2 ">
        <div class="inner p-3 shadow rounded-4">
        <div>
        <div class="d-flex gap-3 align-items-start">
        <img src="${contantlist[i].userimg}" alt="img">
        <div>
        <h3 class="fs-5">${contantlist[i].username}</h3>
        <div class="d-flex align-items-center gap-2">
        <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
        <i class="fa-solid fa-phone text-primary small"></i>
        </div>
        <span class="text-secondary fw-medium">${contantlist[i].usernumber}</span>
        </div>
        </div>
        </div>
        
        <div class="pt-2 d-flex align-items-center gap-2">
        <div class="bg-main p-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-envelope text-violet small"></i>
        </div>
        <span class="text-secondary">${contantlist[i].useremail}</span>
        </div>
        
        <div class="pt-2 d-flex align-items-center gap-2">
        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-location-dot text-success small"></i>
        </div>
        <span class="text-secondary">test</span>
        </div>
        
        <div class="py-3">
        <div class="bg-main p-1 px-2 rounded-2 fit-content w-25">
        <span class="small text-purple">${contantlist[i].usergroup}</span>
        </div>
        </div>
        </div>
        
        
        <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
        <div class="d-flex align-items-center justify-content-between">
        <div class="d-flex gap-3">
        <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-phone text-success small"></i>
        </div>
        <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-envelope text-violet small"></i>
        </div>
        </div>
        
        <div class="d-flex gap-3 align-items-center">
        ${contantlist[i].userfav ?`<button onclick="star(${i})" class="border-0 bg-transparent">
        <i style="color: #fbbf24 ; " class=" fa-solid fa-star "></i>
        </button>`:`<button onclick="star(${i})" class="border-0 bg-transparent">
        <i class="fa-regular fa-star text-secondary"></i>
        </button>`}
        ${contantlist[i].useremerg ?`<button onclick=" heart(${i})" class="border-0 bg-transparent">
        <i class="fa-solid fa-heart text-danger"></i>
        </button>`:`<button onclick=" heart(${i})" class="border-0 bg-transparent">
        <i class="fa-regular fa-heart text-secondary"></i>
        </button>`}
        
        <button onclick="updata(${i})" data-bs-toggle="modal"
data-bs-target="#exampleModal"
    class="border-0 bg-transparent">
        <i class="fa-solid fa-pen text-secondary"></i>
        </button>
        <button onclick="deletitem(${i})" class="border-0 bg-transparent">
        <i class="fa-solid fa-trash text-secondary"></i>
        </button>
        </div>
        </div>
        </div>
        </div> </div>`
    }
    document.getElementById("contant").innerHTML =card
    document.getElementById("total").innerHTML=contantlist.length
} 






    function getfav(){

                contantfavlist=[]
        for (var i=0; i<contantlist.length; i++){
            if(contantlist[i].userfav)
                contantfavlist.push(contantlist[i])
        }
            document.getElementById("favnum").innerHTML=contantfavlist.length
        var card1 = ""; 

for (var i = 0; i <contantfavlist.length; i++) {
    card1 += `
    <div class="contact p-2 d-flex align-items-center justify-content-between gap-2">
        <img src="images/contact-image.jpg" alt="favorite image" class="rounded-2" width="50">
        <div class="contact-info me-auto">
            <h6 class="small fw-medium m-0">${contantfavlist[i].userName}</h6>
            <p class="text-secondary m-0">${contantfavlist[i].userNumber}</p>
        </div>
        <div class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            <i class="fa-solid fa-phone text-success"></i>
        </div>
    </div>`;
}

document.getElementById('favorite').innerHTML = card1;
    }


    function getemerg(){
        contantemerglist =[]
        for (var i=0; i<contantlist.length; i++){
            if(contantlist[i].useremerg)
                contantemerglist.push(contantlist[i])
        }
            document.getElementById("emergnum").innerHTML=contantemerglist.length
          

        var card2 = ""; 

for (var i = 0; i < contantemerglist.length; i++) {
    card2 += `
    <div class="contact p-2 d-flex align-items-center justify-content-between gap-2">
        <img src="images/contact-image.jpg" alt="Emergency image" class="rounded-2" width="50">
        <div class="contact-info me-auto">
            <h6 class="small fw-medium m-0">${contantemerglist[i].userName}</h6>
            <p class="text-secondary m-0">${contantemerglist[i].userNumber}</p>
        </div>
        <div class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            <i class="fa-solid fa-phone text-success"></i>
        </div>
    </div>`;
}

document.getElementById('Emergency').innerHTML = card2;
    }


    function star(index){
        contantlist[index].userfav=!contantlist[index].userfav
    localStorage.setItem("contantlist",JSON.stringify(contantlist))
    getfav()
    display()
}
    function heart(index){
        contantlist[index].useremerg=!contantlist[index].useremerg
    localStorage.setItem("contantlist",JSON.stringify(contantlist))
    getemerg()
    display()
    }
    
    function deletitem(index){
contantlist.splice(index,1)
localStorage.setItem("contantlist",JSON.stringify(contantlist))
    getfav()
    getemerg()
    display()
    }
    var cindex

function updata(index){
    cindex = index
    document.getElementById("addbtn2").classList.replace("d-block","d-none")
    document.getElementById("updatabtn").classList.replace("d-none","d-block")

 contantname  .value = contantlist[index].userName
 contantnumber.value = contantlist[index].userNumber
 contantadders.value =  contantlist[index].useradders
 contantemail .value = contantlist[index].useremail
 contantgroup .value = contantlist[index].usergroup
 contantimg   .value = contantlist[index].userimg
 contantnote  .value = contantlist[index].usernote
 contantfav   .checked =  contantlist[index].userfav
 contantemerg .checked = contantlist[index].useremerg
}
function updatacontant(){
    var usercontant = {
username:contantname.value,
usernumber:contantnumber.value,
useremail:contantemail.value,
useradders:contantadders.value,
usergroup:contantgroup.value,
userimg:contantimg.value,
usernote:contantnote.value,
userfav:contantfav.checked,
useremerg:contantemerg.checked,
    };
    contantlist.splice(cindex,1,usercontant)
    localStorage.setItem("contantlist",JSON.stringify(contantlist))
    getfav()
    getemerg()
    display()
    document.getElementById("addbtn2").classList.replace("d-none","d-block")
     document.getElementById("updatabtn").classList.replace("d-block","d-none")
}
var searchinput= document.getElementById("searchin")
function search(){
for (var i=0; i<contantlist.length; i++)
    if(contantlist[i].username.toLowerCase().includes(searchinput.value.toLowerCase())){
        var card =""
        card+=`
        <div class="contact-card col-12 col-sm-6 p-2 ">
        <div class="inner p-3 shadow rounded-4">
        <div>
        <div class="d-flex gap-3 align-items-start">
        <img src="${contantlist[i].userimg}" alt="img">
        <div>
        <h3 class="fs-5">${contantlist[i].username}</h3>
        <div class="d-flex align-items-center gap-2">
        <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
        <i class="fa-solid fa-phone text-primary small"></i>
        </div>
        <span class="text-secondary fw-medium">${contantlist[i].usernumber}</span>
        </div>
        </div>
        </div>
        
        <div class="pt-2 d-flex align-items-center gap-2">
        <div class="bg-main p-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-envelope text-violet small"></i>
        </div>
        <span class="text-secondary">${contantlist[i].useremail}</span>
        </div>
        
        <div class="pt-2 d-flex align-items-center gap-2">
        <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-location-dot text-success small"></i>
        </div>
        <span class="text-secondary">test</span>
        </div>
        
        <div class="py-3">
        <div class="bg-main p-1 px-2 rounded-2 fit-content w-25">
        <span class="small text-purple">${contantlist[i].usergroup}</span>
        </div>
        </div>
        </div>
        
        
        <div class="border-top border-1 border-secondary border-opacity-10 pt-3">
        <div class="d-flex align-items-center justify-content-between">
        <div class="d-flex gap-3">
        <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-phone text-success small"></i>
        </div>
        <div class="bg-main bg-opacity-10 py-1 px-2 rounded-2 fit-content">
        <i class="fa-solid fa-envelope text-violet small"></i>
        </div>
        </div>
        
        <div class="d-flex gap-3 align-items-center">
        ${contantlist[i].userfav ?`<button onclick="star(${i})" class="border-0 bg-transparent">
        <i style="color: #fbbf24 ; " class=" fa-solid fa-star "></i>
        </button>`:`<button onclick="star(${i})" class="border-0 bg-transparent">
        <i class="fa-regular fa-star text-secondary"></i>
        </button>`}
        ${contantlist[i].useremerg ?`<button onclick=" heart(${i})" class="border-0 bg-transparent">
        <i class="fa-solid fa-heart text-danger"></i>
        </button>`:`<button onclick=" heart(${i})" class="border-0 bg-transparent">
        <i class="fa-regular fa-heart text-secondary"></i>
        </button>`}
        
        <button onclick="updata(${i})" data-bs-toggle="modal"
data-bs-target="#exampleModal"
    class="border-0 bg-transparent">
        <i class="fa-solid fa-pen text-secondary"></i>
        </button>
        <button onclick="deletitem(${i})" class="border-0 bg-transparent">
        <i class="fa-solid fa-trash text-secondary"></i>
        </button>
        </div>
        </div>
        </div>
        </div> </div>`
    
    }
    document.getElementById("contant").innerHTML =card

}