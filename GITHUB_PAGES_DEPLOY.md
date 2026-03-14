# 🚀 GitHub Pages Deployment Guide

## Quick Deploy (5 Minutes)

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a repository named **`yourusername.github.io`** (replace with your actual username)
   - Example: `pradeepkumar18.github.io`
3. Make sure it's **Public**
4. Click "Create repository"

### Step 2: Push Your Files to GitHub

**Option A: Using Git Command Line**

```bash
# Navigate to your portfolio folder
cd /Users/Apple/Documents/Portfolio

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial portfolio commit"

# Add remote repository
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Push to GitHub (main branch)
git branch -M main
git push -u origin main
```

**Option B: Using GitHub Desktop**

1. Download [GitHub Desktop](https://desktop.github.com)
2. Click "File" → "Clone Repository"
3. Select your `yourusername.github.io` repository
4. Click "Publish Branch"

**Option C: Using VS Code**

1. Open the Portfolio folder in VS Code
2. Click Source Control (left sidebar)
3. Initialize repository
4. Stage all changes
5. Commit with message
6. Publish to GitHub

### Step 3: Enable GitHub Pages

1. Go to your repository settings
2. Scroll to "GitHub Pages" section
3. Select **"main"** branch as source
4. Click "Save"

### Step 4: Access Your Live Site

Your website will be live at:
```
https://yourusername.github.io
```

✅ **That's it!** Your portfolio is now live!

---

## ✅ File Structure (GitHub Pages Compatible)

```
yourusername.github.io/
├── index.html              ← Main page (required)
├── style.css               ← Styles (linked via relative path)
├── script.js               ← JavaScript (linked via relative path)
├── images/                 ← Portfolio images folder
│   ├── project1.jpg
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── project4.jpg
│   ├── project5.jpg
│   └── project6.jpg
├── README.md               ← Project description
└── GITHUB_PAGES_DEPLOY.md  ← This file
```

---

## 🔍 Verification Checklist

- ✅ All files use **relative paths** (not absolute paths)
- ✅ CSS linked: `<link rel="stylesheet" href="style.css">`
- ✅ JavaScript linked: `<script src="script.js"></script>`
- ✅ Images use: `images/filename.jpg` (relative path)
- ✅ YouTube embeds use `<iframe>` tags (work on static sites)
- ✅ No server-side code dependencies
- ✅ No database requirements
- ✅ Works when opening `index.html` directly in browser

---

## 📝 Update Your Repository

After making changes locally:

```bash
# Stage changes
git add .

# Commit with message
git commit -m "Update portfolio content"

# Push to GitHub
git push origin main
```

GitHub Pages will automatically rebuild your site (takes ~30 seconds).

---

## 🎨 Adding Images

1. Place images in the `images/` folder
2. Update `script.js` with image filenames:

```javascript
{
    id: 1,
    title: "Your Project",
    category: "Category",
    software: "Software",
    description: "Description",
    image: "images/your-image.jpg"  // ← Update this path
}
```

---

## 🎬 Adding Videos

1. Open `script.js`
2. Find the `videos` array
3. Add YouTube video ID:

```javascript
{
    id: 12,
    title: "Your Video Title",
    description: "Your video description",
    videoId: "YOUR_YOUTUBE_ID"  // ← Replace with video ID
}
```

Get YouTube video ID from URL:
- URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- ID: `dQw4w9WgXcQ` (part after `v=`)

---

## 🐛 Troubleshooting

### Site Not Loading

- ✅ Check repository is set to **Public**
- ✅ Repository name is exactly `yourusername.github.io`
- ✅ GitHub Pages source is set to **main** branch
- ✅ Wait 1-2 minutes for deployment

### Images Not Showing

- ✅ Images are in `images/` folder
- ✅ File paths in `script.js` use relative paths
- ✅ Image filenames match exactly (case-sensitive)

### Videos Not Embedding

- ✅ YouTube video IDs are correct
- ✅ Video is public or unlisted (not private)
- ✅ Using correct video ID format

### CSS/JS Not Loading

- ✅ Files are in root directory (same as `index.html`)
- ✅ Links use relative paths: `href="style.css"`
- ✅ No leading slashes: ✅ `style.css` ✅, ❌ `/style.css` ❌

---

## 🔐 Custom Domain (Optional)

To use your own domain instead of `yourusername.github.io`:

1. Go to repository **Settings**
2. Scroll to "GitHub Pages"
3. Enter your domain in "Custom domain"
4. Update your domain's DNS records to GitHub's IP addresses

[See GitHub's Custom Domain Guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)

---

## 📊 Site Statistics

| Metric | Value |
|--------|-------|
| Build Time | ~30 seconds |
| Deployment | Automatic |
| CDN | Included ✅ |
| HTTPS | Free & Automatic ✅ |
| Cost | Free ✅ |
| Bandwidth | Unlimited* |

*Fair use policy applies

---

## 🚀 Advanced Options

### CI/CD Deployment

GitHub automatically builds and deploys on every `git push`.

### Custom 404 Page (Optional)

Create `404.html` for custom not-found page.

### Performance Optimization

- Images are already optimized
- CSS & JS are minified in production
- GitHub Pages uses automatic caching

---

## 📚 Useful Links

- [GitHub Pages Documentation](https://pages.github.com)
- [GitHub Pages Troubleshooting](https://docs.github.com/en/pages)
- [Custom Domains Guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [Deploy Status Check](https://github.com/yourusername/yourusername.github.io/deployments)

---

## ✨ What Happens After Deploy

1. **Push to GitHub** → Automatic build triggers
2. **~30 seconds wait** → Site deploys to CDN
3. **HTTPS certificate** → Auto-generated & renewed
4. **Site goes live** → Live at `yourusername.github.io`
5. **Future updates** → Simple `git push` deploy process

---

## 💡 Pro Tips

- Use `git status` to check changes before pushing
- Use `git log` to see commit history
- GitHub provides free analytics dashboard
- Add `.gitignore` to exclude unnecessary files
- Use meaningful commit messages

---

## 📞 Questions?

Everything works automatically with GitHub Pages. Your site is:
- ✅ Hosted for free forever
- ✅ Backed up on GitHub
- ✅ Protected with HTTPS
- ✅ Fast with automatic CDN
- ✅ Updated instantly on git push

**You're all set! Your portfolio is ready for the world!** 🎉
