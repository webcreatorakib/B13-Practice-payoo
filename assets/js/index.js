document.getElementById('formButton')
.addEventListener('click',function(){
    const mobile = 1738047593;
    const pass = 1111;
    const phoneNumber = parseInt(document.querySelector('#phone').value);
    const password = document.querySelector('#password').value;
    const numberPass = parseInt(password);
    if(mobile === phoneNumber && pass === numberPass){
        window.location.href = "assets/pages/addMoney.html";
    }else{
        alert("Info wrong");
    }
})
