// Sample blog posts
const blogPosts = [
  { title: "Why Learn Web Development?", img: "https://img.freepik.com/free-vector/creative-gradient-code-logo_23-2148820572.jpg", text: "Web development is a future-proof skill with endless opportunities." },
  { title: "Optimizing Web Apps", img:"https://tse4.mm.bing.net/th/id/OIP.xZ2N3xVlsBkHtXYNIbHtYwHaDS?rs=1&pid=ImgDetMain&o=7&rm=3",text: "Learn about performance improvements, lazy loading, and minification." },
  { title: "Responsive Design Tips", img: "https://tse4.mm.bing.net/th/id/OIP.zEzOkJB9dPpb0e-bdTbrqwHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", text: "Make your site mobile-friendly with CSS grid and media queries." }
];

const blogContainer = document.getElementById("blog-posts");

if (blogContainer) {
  blogPosts.forEach(post => {
    const div = document.createElement("div");
    div.classList.add("blog-post");
    div.innerHTML = `
      <img src="${post.img}" alt="${post.title}" loading="lazy">
      <h3>${post.title}</h3>
      <p>${post.text}</p>
    `;
    blogContainer.appendChild(div);
  });
}