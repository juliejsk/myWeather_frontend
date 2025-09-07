


  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");


    setTimeout(() => {
      toast.classList.remove("show");
    },1000);
  }

    function showToast2(message) {
   
    const toast2 = document.getElementById("toast2");
    toast2.textContent = message;
    toast2.classList.add("show");

    setTimeout(() => {
    toast2.classList.remove("show");
    },1000);
  }

//SIGN-UP
document.querySelector('#register').addEventListener("click", function() {
   const user = {
    name : document.querySelector("#registerName").value, 
    email: document.querySelector("#registerEmail").value, 
    password: document.querySelector("#registerPassword").value,
   }; 

   fetch(`https://my-weather-backend.vercel.app/users/signup`,{
    method: "POST",
    headers: { "Content-Type": "application/json"},
    body: JSON.stringify(user),
   })
   .then(response => response.json())
   .then(data => {
    if(data.result) {
        window.location.assign('index.html')
    }else {
        showToast(data.error)
    }
   })
})

//SIGN-IN 
document.querySelector('#connection').addEventListener("click", function() {
const user = {
    email:document.querySelector('#connectionEmail').value,
    password:document.querySelector('#connectionPassword').value,
};

fetch(`https://my-weather-backend.vercel.app/users/signin`,{
    method: "POST",
    headers: { "Content-Type": "application/json"},
    body: JSON.stringify(user),
})
.then(response => response.json())
.then(data => {
    if(data.result){
      
        window.location.assign("index.html");
    }else {
      
        showToast2(data.error)
    }
})

})


















