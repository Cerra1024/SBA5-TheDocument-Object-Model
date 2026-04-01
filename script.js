const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postContent = document.getElementById("postContent");
const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");
const postsContainer = document.getElementById("postsContainer");

let posts = [];
let editPostId = null; 

window.addEventListener("DOMContentLoaded", () => {
  const storedPosts = localStorage.getItem("posts");
  if (storedPosts) {
    posts = JSON.parse(storedPosts);
    renderPosts();
  }
});

function renderPosts() {
  postsContainer.innerHTML = ""; 

  posts.forEach(post => {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post");
    postDiv.dataset.id = post.id;

    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.content}</p>
      <p><small>${post.createdAt || ""}</small></p>
      <button class="editBtn">Edit</button>
      <button class="deleteBtn">Delete</button>
    `;

    postsContainer.appendChild(postDiv);
  });
}

function validateForm() {
  let isValid = true;

  if (!postTitle.value.trim()) {
    titleError.textContent = "Title is required";
    isValid = false;
  } else {
    titleError.textContent = "";
  }

  if (!postContent.value.trim()) {
    contentError.textContent = "Content is required";
    isValid = false;
  } else {
    contentError.textContent = "";
  }

  return isValid;
}

postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const newPost = {
    id: editPostId || Date.now(),
    title: postTitle.value,
    content: postContent.value,
    createdAt: new Date().toLocaleString()
  };

  if (editPostId) {
    
  
    posts = posts.map(post => post.id === editPostId ? newPost : post);
    editPostId = null;
  } else {
   
    posts.push(newPost);
  }

  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();
  postForm.reset();
});

postsContainer.addEventListener("click", (e) => {
  const postDiv = e.target.closest(".post");
  if (!postDiv) return;

  const postId = Number(postDiv.dataset.id);

  if (e.target.classList.contains("deleteBtn")) {
    posts = posts.filter(post => post.id !== postId);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
  }

  if (e.target.classList.contains("editBtn")) {
    const post = posts.find(post => post.id === postId);
    postTitle.value = post.title;
    postContent.value = post.content;
    editPostId = postId;
  }
}); 