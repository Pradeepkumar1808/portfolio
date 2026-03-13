# 🎨 Professional 3D Artist Portfolio Website

A clean, modern, responsive portfolio website built with vanilla HTML, CSS, and JavaScript. Perfect for showcasing 3D art, product visualization, game assets, and animations.

---

## 📋 Features

✅ **Dark Professional Theme** - Modern dark design with cyan & green accents  
✅ **Fully Responsive** - Optimized for desktop, tablet, and mobile  
✅ **Lightweight** - Pure HTML/CSS/JS (no frameworks)  
✅ **Fast Loading** - Optimized for GitHub Pages & Netlify  
✅ **Smooth Animations** - Hover effects, fade-in scroll animations, particle effects  
✅ **Portfolio Modal** - Click projects to view details with navigation  
✅ **YouTube Integration** - Easy video embedding  
✅ **Contact Form** - Simple form with visual feedback  
✅ **Hamburger Menu** - Mobile-friendly navigation  
✅ **Well Organized** - Clean, commented code  

---

## 🎯 Quick Start

### 1. **Setup**

The portfolio is ready to use. Just open `index.html` in a web browser.

```bash
open index.html
```

Or serve locally:
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (http-server)
npx http-server
```

Then visit `http://localhost:8000`

---

## 🖼️ Adding Your Portfolio Images

### Portfolio Images Setup

1. Add your project images to the `images/` folder
2. Update the image filenames in `script.js`

**Example:**
```javascript
{
    id: 1,
    title: "Your Project Title",
    category: "Product Visualization",
    software: "Blender, V-Ray",
    description: "Your project description here",
    image: "images/your-image.jpg"  // ← Update this path
}
```

### Supported Image Formats
- `.jpg`, `.jpeg`
- `.png`
- `.webp`

### Image Recommendations
- **Portfolio thumbnails:** 800x800 px or larger squares
- **Quality:** High quality images (compress to keep site fast)
- **File size:** Aim for 200-500 KB per image

---

## 🎬 Adding YouTube Videos

1. Open `script.js`
2. Find the `videos` array
3. Replace `VIDEO_ID` with your YouTube video ID

**Example:**
```javascript
{
    id: 1,
    title: "Your Video Title",
    description: "Your video description",
    videoId: "dQw4w9WgXcQ"  // ← Replace with your YouTube video ID
}
```

### How to Get a YouTube Video ID:
- YouTube URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Video ID: `dQw4w9WgXcQ` (the part after `v=`)

---

## ✏️ Customization Guide

### 🎨 Change Colors

Open `style.css` and modify the CSS variables:

```css
:root {
    --primary-dark: #0f0f0f;           /* Main background */
    --secondary-dark: #1a1a1a;         /* Cards background */
    --accent-color: #00e0ff;           /* Cyan accent */
    --accent-alt: #4CAF50;             /* Green accent */
    --text-light: #ffffff;             /* Text color */
    --text-muted: #b0b0b0;             /* Muted text */
    --border-color: #2a2a2a;           /* Borders */
}
```

### 👤 Update Your Information

Edit `index.html`:

```html
<!-- Hero Section -->
<h1 class="hero-title">Your Name Here</h1>
<p class="hero-subtitle">Your Title | Your Specialties</p>

<!-- About Section -->
<p>Your bio here...</p>

<!-- Contact Section -->
<a href="mailto:your-email@example.com">Email</a>
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
```

### 📧 Contact Email

1. Open `index.html`
2. Find the contact section
3. Replace `pradeep@example.com` with your email

```html
<a href="mailto:your-email@example.com">Email</a>
```

### 🔗 Social Links

Update these URLs in `index.html`:

```html
<a href="https://linkedin.com/in/yourprofile" target="_blank">LinkedIn</a>
<a href="https://artstation.com/yourprofile" target="_blank">ArtStation</a>
<a href="https://instagram.com/yourprofile" target="_blank">Instagram</a>
```

### 📝 Modify Skills

Edit the skills in `index.html`:

```html
<div class="skills-grid">
    <div class="skill-item">Your Skill 1</div>
    <div class="skill-item">Your Skill 2</div>
    <!-- Add more skills -->
</div>
```

### 🎬 Add More Projects

Open `script.js` and add to the `portfolioProjects` array:

```javascript
{
    id: 7,
    title: "Your New Project",
    category: "Your Category",
    software: "Your Software",
    description: "Your project description",
    image: "images/your-image.jpg"
}
```

### 🎥 Add More Videos

Open `script.js` and add to the `videos` array:

```javascript
{
    id: 4,
    title: "Your Video Title",
    description: "Your video description",
    videoId: "YOUR_YOUTUBE_ID"
}
```

---

## 🚀 Deployment

### **Deploy to GitHub Pages** (Free)

1. Create a GitHub repository named `yourusername.github.io`
2. Push your files to the repository
3. Visit `https://yourusername.github.io`

### **Deploy to Netlify** (Free)

1. Sign up at [netlify.com](https://netlify.com)
2. Connect your GitHub repository or drag & drop your files
3. Your site will be live at `your-site.netlify.app`

### **Deploy to Vercel** (Free)

1. Sign up at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Your site will auto-deploy with each commit

---

## 📱 Responsive Breakpoints

The website is optimized for:

- **Desktop:** 1024px and above
- **Tablet:** 768px to 1023px
- **Mobile:** Below 768px

---

## 📂 Project Structure

```
Portfolio/
│
├── index.html          # Main HTML file
├── style.css           # All styling & animations
├── script.js           # Interactivity & data
├── images/             # Your portfolio images
│   ├── project1.jpg
│   ├── project2.jpg
│   └── ...
└── README.md           # This file
```

---

## 🛠️ Customization Examples

### Change Gradient Colors

In `style.css`, find any `linear-gradient` and modify:

```css
background: linear-gradient(135deg, #00e0ff, #4CAF50);
```

### Adjust Font Size

Modify `font-size` in `style.css`:

```css
.hero-title {
    font-size: 4.5rem;  /* Change this value */
}
```

### Change Section Padding

```css
.portfolio {
    padding: 5rem 0;  /* Change this value */
}
```

### Modify Hover Effects

```css
.portfolio-item:hover {
    transform: translateY(-10px);  /* Change distance */
    box-shadow: 0 0 20px rgba(0, 224, 255, 0.2);  /* Change shadow */
}
```

---

## ⚡ Performance Tips

1. **Compress Images** - Use tools like TinyPNG or Squoosh
2. **Use WebP Format** - Smaller file sizes for images
3. **Lazy Load Images** - Already implemented in script.js
4. **Minimize CSS/JS** - Optional for production
5. **Use a CDN** - Netlify & Vercel provide this for free

---

## 🐛 Troubleshooting

### Images Not Loading

1. Make sure images are in the `images/` folder
2. Check file paths in `script.js` are correct
3. Verify image file names (case-sensitive on servers)
4. Use JPEG or PNG format

### Videos Not Embedding

1. Check YouTube video ID is correct
2. Ensure video is not private/unlisted
3. Try embedding from YouTube's embed button

### Hamburger Menu Not Working

Make sure `script.js` is linked in `index.html`:
```html
<script src="script.js"></script>
```

### Styling Issues

1. Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
2. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
3. Check that `style.css` is in the same folder as `index.html`

---

## 📦 File Size Report

- `index.html` - ~8 KB
- `style.css` - ~25 KB
- `script.js` - ~12 KB
- **Total (without images)** - ~45 KB

Perfect for free hosting!

---

## 🎓 Code Quality

✅ Valid HTML5  
✅ Modern CSS3 with Grid & Flexbox  
✅ Vanilla JavaScript (no dependencies)  
✅ Fully commented code  
✅ Best practices followed  
✅ SEO friendly  
✅ Accessibility considered  

---

## 📄 License

Free to use and modify for your portfolio!

---

## 💡 Feature Ideas for Future Updates

- Dark/Light theme toggle
- Projects filter by category
- Blog section
- Newsletter signup
- Analytics integration
- Multi-language support

---

## 🤝 Questions?

Refer to the inline comments in the code files for detailed explanations of each section.

---

**Built with ❤️ for 3D Artists**

Updated: 2026
