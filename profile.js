var loggedIn = JSON.parse(localStorage.getItem('loggedIn'))

if (!loggedIn) {
    alert('create your account')
    window.location = 'login.html'
    
}


var profilename = document.querySelector('#profileName')
var email = document.querySelector('#email')

var edit = document.querySelector('#editProfileBtn')
var jobs = document.querySelector('#jobs')
var logout = document.querySelector('#logout')
var modal = document.querySelector('.modalmain')

modal.classList.add('hide')
var closebtn = document.querySelector('#closebtn')
var submit = document.querySelector('#submit')
var dp = document.querySelector('#dp')



profilename.innerHTML = `${loggedIn.firstname} ${loggedIn.lastname}`



edit.addEventListener('click', () => {
    console.log('click huaa');
    modal.classList.remove('hide')



})
closebtn.addEventListener('click', () => {
    console.log('click');
    
    modal.classList.add('hide')
})

submit.addEventListener('click', () => {
    var updateuser = JSON.parse(localStorage.getItem('loggedIn')) || []


    var username = document.getElementById('name')
    var bio = document.getElementById('bio')
    var imgurl = document.getElementById('imgurl')

    if(!username.value || !bio.value || !imgurl.value){
      return  alert('All feilds are required')
    }
    var updateObj = {
        name: username.value,
        bio: bio.value,
        imgurl: imgurl.value
    }
    localStorage.setItem('loggedIn' , JSON.stringify(updateObj))

    if(username){
    profilename.innerHTML = `${username.value}`
    
    }
    if(bio){
    profileBio.innerHTML = `${bio.value}`
    }
    if(imgurl){
   dp.src = `${imgurl.value}`
    }

    

    modal.classList.add('hide')

    
    username.value = ""
    bio.value = ""
    imgurl.value = ""
})

logout.addEventListener('click',()=>{
    localStorage.removeItem('loggedIn')
    window.location = 'login.html'
    
})




