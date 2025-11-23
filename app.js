var loggedInUser = JSON.parse(localStorage.getItem('loggedIn'));
var postdetails = JSON.parse(localStorage.getItem('postdetails')) || [];

const createPostBtn = document.querySelector('#cardpost');
const postModal = document.getElementById('postModal');
const closeModal = document.getElementById('closeModal');

const publish = document.getElementById('publish');

const postText = document.getElementById('postText');
const imgurl = document.getElementById('imgurl');
const feed = document.getElementById('feed');

var num = 0

// Function to render a single post
function renderPost(userPost, prepend = true) {
     var date = new Date()
    var hour = date.getHours()
    var minutes = date.getMinutes()
    var card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
     <i id="deletebtn" class="fa-solid fa-xmark"></i>
       <div class="post-head">
       
       
            <div class="avatar" style="width:50px; height:50px;background-image: url(${loggedInUser.imgurl}); background-size: cover;"></div>
            <div>
              <div style="font-size:17px; font-weight:700">${loggedInUser.firstname}</div>
              <div style="font-size:13px;color:var(--muted)">${hour}:${minutes} · 🌍 Public</div>
            </div>
       </div>

       <div style="margin-top:14px; font-size:15px">${userPost.text}</div>
       ${userPost.img ? `<div class="post-media"><img src="${userPost.img}" /></div>` : ''}

      <div class="actions">
        <span class="like-btn">👍 Like</span>
        <span class="comment-btn">💬 Comment</span>
        <span class="share-btn">↗️ Share</span>
      </div>
    `;

    if (prepend) feed.prepend(card);
    else feed.appendChild(card);
}

// Render saved posts on page load
function renderAllPosts() {
    feed.innerHTML = '';
    postdetails.forEach(post => renderPost(post, false));
}

// Call render on page load
renderAllPosts();

// Create Post Functionality
publish.addEventListener('click', () => {
    const text = postText.value.trim();
    const img = imgurl.value.trim();

   
    


    if (text !== '') {
        const userPost = { text: text, img: img };
        postdetails.push(userPost);
        localStorage.setItem('postdetails', JSON.stringify(postdetails));

        renderPost(userPost);
        postText.value = '';
        imgurl.value = '';
    }
});

// Like Button Toggle
document.addEventListener('click', (e) => {
   
    num = 1
    if (e.target.classList.contains('like-btn')) {
        e.target.classList.toggle('active-like');
        e.target.textContent = e.target.classList.contains('active-like') ? `${num}:❤️ Liked `: '👍 Like';
    }
});

const deletebtn = document.querySelectorAll('#deletebtn');
console.log(deletebtn);


deletebtn.forEach((dlt)=>{
dlt.addEventListener('click',(e)=>{
    console.log('click');

    e.target.parentElement.remove()
    
})
})

dp.addEventListener('click',()=>{
    console.log('click')
    window.location = 'profile.html'
})


var search = document.getElementById("search");
var searchinp = document.getElementById("searchinp");

// Search Functionality
search.addEventListener("click", () => {
    var query = searchinp.value.toLowerCase();
    feed.innerHTML = ""; // Clear old feed

    const filtered = postdetails.filter(post =>
        post.text.toLowerCase().includes(query)
    );

    filtered.forEach(p => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
        <div class="post-head">
            <div class="avatar" style="width:50px; height:50px"></div>
            <div>
                <div style="font-size:17px; font-weight:700">${loggedInUser.firstname}</div>
                <div style="font-size:13px;color:var(--muted)">🌍 Public</div>
            </div>
        </div>

        <div style="margin-top:14px; font-size:15px">${p.text}</div>

        <div class="post-media">
            <img src="${p.img}" />
        </div>

        <div class="actions">
            <span class="like-btn">👍 Like</span>
            <span class="comment-btn">💬 Comment</span>
            <span class="share-btn">↗️ Share</span>
        </div>
        `;

        feed.prepend(card);
    });

    // If no result
    if(filtered.length === 0){
        feed.innerHTML = "<p style='text-align:center;color:gray;'>No posts found</p>";
    }
});


const sortPosts = document.getElementById("sortPosts");


// latest.addEventListener('click',()=>{
//      postdetails.sort((a, b) => b.time - a.time);
//      localStorage.setItem('postdetails', JSON.stringify(postdetails));
//   renderFeed();
// })
// oldest.addEventListener('click',()=>{
//      postdetails.sort((a, b) => b.time - a.time);
//      localStorage.setItem('postdetails', JSON.stringify(postdetails));
//   renderFeed();
// })

sortPosts.addEventListener("change", () => {
  const sortType = sortPosts.value;

  if (sortType === "latest") {
    // Latest first (newest on top)
    postdetails.sort((a, b) => b.time - a.time);
  } else {
    // Oldest first
    postdetails.sort((a, b) => a.time - b.time);
  }

  localStorage.setItem('postdetails', JSON.stringify(postdetails));
  renderFeed();
});


const toggle = document.getElementById("toggleBtn");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});