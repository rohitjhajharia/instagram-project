// Example post data
const posts = [
  { img: "post1.jpg", caption: "Sunset vibes 🌅", likes: 800, comments: 45 },
  { img: "post2.jpg", caption: "Morning coffee ☕", likes: 600, comments: 30 },
  { img: "post3.jpg", caption: "Beach day 🏖️", likes: 950, comments: 70 }
];

const postsContainer = document.getElementById("postsContainer");

// Render posts dynamically
posts.forEach(post => {
  const div = document.createElement("div");
  div.classList.add("post");
  div.innerHTML = `
    <img src="${post.img}" alt="Post image">
    <p>${post.caption}</p>
    <p>❤️ ${post.likes} Likes | 💬 ${post.comments} Comments</p>
  `;
  postsContainer.appendChild(div);
});
