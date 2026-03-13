# ⚡ QUICK START GUIDE

## 🎯 Get Started in 3 Steps

### Step 1: Run Locally (Optional)
```bash
cd /Users/Apple/Documents/Portfolio
python -m http.server 8000
# Visit: http://localhost:8000
```

### Step 2: Customize Your Info

**Open `index.html` and replace:**
- "Pradeep Kumar" → Your name
- Subtitle → Your title/specialties
- Contact email → Your email
- Social links → Your profiles

### Step 3: Add Your Images & Videos

**Portfolio Images:**
1. Add `.jpg` or `.png` files to `images/` folder
2. Open `script.js`
3. Update the `portfolioProjects` array with your image file names

**YouTube Videos:**
1. Open `script.js`
2. Find `videoId: "dQw4w9WgXcQ"` 
3. Replace with your YouTube video IDs

---

## 📋 File Guide

| File | Purpose |
|------|---------|
| `index.html` | Website structure & content |
| `style.css` | All styling & animations |
| `script.js` | Interactivity & dynamic content |
| `images/` | Your portfolio images folder |
| `README.md` | Full documentation |

---

## 🎨 Colors You Can Change

**In `style.css` (top of file):**

```css
--primary-dark: #0f0f0f;    /* Dark background */
--accent-color: #00e0ff;    /* Cyan - buttons, highlights */
--accent-alt: #4CAF50;      /* Green - accents */
```

---

## 📸 Image Recommendations

- **Format:** JPG or PNG
- **Size:** 800x800px minimum (square works best)
- **File Size:** 200-500 KB per image
- **Location:** `images/` folder

---

## 🚀 Deploy for Free

**GitHub Pages (Best):**
1. Create repo: `yourusername.github.io`
2. Push files
3. Live at: `https://yourusername.github.io`

**Netlify (Easy):**
1. Sign up at netlify.com
2. Drag & drop your folder
3. Auto-deploy & custom domain support

---

## ❌ Common Issues

| Issue | Solution |
|-------|----------|
| Images not showing | Check file path in `script.js` |
| Mobile menu not working | Refresh browser (Cmd+Shift+R) |
| Videos not embeding | Get correct YouTube ID (after `v=` in URL) |
| Styling weird | Clear cache & hard refresh |

---

## 📝 Data to Change

**All portfolio/video data is in `script.js`**

Search for `portfolioProjects` or `videos` array to add/modify items.

---

## ✨ Features Included

✅ Smooth scrolling  
✅ Hover animations  
✅ Modal image viewer  
✅ Hamburger mobile menu  
✅ Particle background  
✅ Responsive design  
✅ Contact form  
✅ Social links  
✅ YouTube integration  
✅ Lightweight (45 KB)  

---

## 🔗 Social Media Links to Update

```html
<!-- In index.html, find contact section -->
<a href="mailto:YOUR-EMAIL">Email</a>
<a href="https://linkedin.com/in/YOUR-PROFILE">LinkedIn</a>
<a href="https://artstation.com/YOUR-PROFILE">ArtStation</a>
<a href="https://instagram.com/YOUR-PROFILE">Instagram</a>
```

---

**Need more details? See README.md**
