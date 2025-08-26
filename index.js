import express from 'express';
import bodyParser from 'body-parser';
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Store all posts in memory
let posts = [];

// Show homepage (form)
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Handle form submission
app.post('/submit', (req, res) => {
    const { blog, author, content } = req.body;

    // Save post as an object
    const newPost = {
        id: posts.length + 1, // simple ID
        title: blog,
        author: author,
        content: content
    };

    posts.push(newPost);

    res.send(`
  <body style="
    background: linear-gradient(to right, #6a11cb, #2575fc);
    color: #fff;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    padding: 20px;
  ">
    <div style="
      background: rgba(255,255,255,0.1);
      padding: 25px 30px;
      border-radius: 15px;
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
      text-align: center;
    ">
      <h1 style="text-shadow: 2px 2px 5px rgba(0,0,0,0.3);">Post Added!</h1>
      <p style="font-size: 1.2em;"><strong>${blog}</strong> by ${author}</p>
      <div style="margin-top: 20px; display: flex; gap: 15px; justify-content: center;">
        <a href="/" style="
          padding: 10px 20px;
          background: #ffae03;
          color: #333;
          text-decoration: none;
          font-weight: bold;
          border-radius: 10px;
          transition: all 0.3s ease;
        " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">Go Back</a>
        
        <a href="/posts" style="
          padding: 10px 20px;
          background: #ffae03;
          color: #333;
          text-decoration: none;
          font-weight: bold;
          border-radius: 10px;
          transition: all 0.3s ease;
        " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">View All Posts</a>
      </div>
    </div>
  </body>
`);

});

// Show all posts (titles only)
app.get('/posts', (req, res) => {
    if (posts.length === 0) {
        return res.send(`
          <body style="
            background: linear-gradient(to right, #6a11cb, #2575fc);
            color: #fff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 20px;
          ">
            <div style="
              background: rgba(255,255,255,0.1);
              padding: 25px 30px;
              border-radius: 15px;
              box-shadow: 0 8px 25px rgba(0,0,0,0.2);
              text-align: center;
            ">
              <h1>No posts yet!</h1>
              <a href="/" style="
                margin-top: 20px;
                display: inline-block;
                padding: 10px 20px;
                background: #ffae03;
                color: #333;
                text-decoration: none;
                font-weight: bold;
                border-radius: 10px;
                transition: all 0.3s ease;
              " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">Create a Post</a>
            </div>
          </body>
        `);
    }

    let list = posts.map(p => `
      <div style="
        background: rgba(255,255,255,0.1);
        padding: 20px 25px;
        border-radius: 15px;
        box-shadow: 0 6px 20px rgba(0,0,0,0.2);
        width: 250px;
        text-align: center;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        margin: 10px;
      " onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.3)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 6px 20px rgba(0,0,0,0.2)';">
        <a href="/post/${p.id}" style="text-decoration: none; color: #fff; font-size: 1.2em; font-weight: bold;">
          ${p.title}
        </a>
      </div>
    `).join("");

    res.send(`
      <body style="
        background: linear-gradient(to right, #6a11cb, #2575fc);
        color: #fff;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px;
        min-height: 100vh;
      ">
        <h1 style="text-shadow: 2px 2px 5px rgba(0,0,0,0.3); margin-bottom: 25px;">All Blog Posts</h1>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; max-width: 1000px;">
          ${list}
        </div>
        <a href="/" style="
          margin-top: 30px;
          padding: 12px 25px;
          background: #ffae03;
          color: #333;
          text-decoration: none;
          font-weight: bold;
          border-radius: 10px;
          transition: all 0.3s ease;
        " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">
          Go Back
        </a>
      </body>
    `);
});

// Show single post by ID
app.get('/post/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.send(`
          <body style="
            background: linear-gradient(to right, #6a11cb, #2575fc);
            color: #fff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 20px;
          ">
            <div style="
              background: rgba(255,255,255,0.1);
              padding: 25px 30px;
              border-radius: 15px;
              box-shadow: 0 8px 25px rgba(0,0,0,0.2);
              text-align: center;
            ">
              <h1>Post Not Found</h1>
              <a href="/posts" style="
                margin-top: 20px;
                display: inline-block;
                padding: 10px 20px;
                background: #ffae03;
                color: #333;
                text-decoration: none;
                font-weight: bold;
                border-radius: 10px;
                transition: all 0.3s ease;
              " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">Back to Posts</a>
            </div>
          </body>
        `);
    }

    res.send(`
      <body style="
        background: linear-gradient(to right, #6a11cb, #2575fc);
        color: #fff;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 20px;
      ">
        <div style="
          background: rgba(255,255,255,0.1);
          padding: 30px 35px;
          border-radius: 15px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.2);
          max-width: 600px;
          text-align: center;
        ">
          <h1 style="text-shadow: 2px 2px 5px rgba(0,0,0,0.3);">${post.title}</h1>
          <p style="font-size: 1.1em;"><strong>Author:</strong> ${post.author}</p>
          <p style="margin-top: 15px; font-size: 1em; line-height: 1.5;">${post.content}</p>
          <div style="margin-top: 25px; display: flex; gap: 15px; justify-content: center;">
            <a href="/posts" style="
              padding: 10px 20px;
              background: #ffae03;
              color: #333;
              text-decoration: none;
              font-weight: bold;
              border-radius: 10px;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">Back to Posts</a>
            <a href="/" style="
              padding: 10px 20px;
              background: #ffae03;
              color: #333;
              text-decoration: none;
              font-weight: bold;
              border-radius: 10px;
              transition: all 0.3s ease;
            " onmouseover="this.style.background='#ffc658';" onmouseout="this.style.background='#ffae03';">Create New Post</a>
          </div>
        </div>
      </body>
    `);
});

app.listen(3000, () => {
    console.log('✅ Server running at http://localhost:3000');
});
