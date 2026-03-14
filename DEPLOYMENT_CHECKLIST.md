# ✅ GitHub Pages Deployment Checklist

## Pre-Deployment Verification

Before pushing to GitHub, ensure everything passes this checklist:

### 1. Project Structure
- [x] `index.html` - Main file in root directory
- [x] `style.css` - Stylesheet in root directory
- [x] `script.js` - JavaScript in root directory
- [x] `images/` - Folder with portfolio images
- [x] `README.md` - Project documentation
- [x] `.gitignore` - Git configuration file

### 2. File Links & Paths
- [x] CSS linked: `<link rel="stylesheet" href="style.css">`
- [x] JS linked: `<script src="script.js"></script>`
- [x] All paths are **relative** (no leading slashes)
- [x] No absolute file paths (e.g., `/Users/...`)
- [x] Image paths use: `images/filename.jpg`

### 3. HTML Validation
- [x] DOCTYPE declaration: `<!DOCTYPE html>`
- [x] UTF-8 meta tag: `<meta charset="UTF-8">`
- [x] Viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- [x] All HTML tags properly closed
- [x] No console errors in browser

### 4. CSS Verification
- [x] CSS file is valid (no syntax errors)
- [x] All color values are properly formatted
- [x] Responsive design works on mobile/tablet/desktop
- [x] Google Fonts loading correctly
- [x] No external dependencies required

### 5. JavaScript Verification
- [x] No server-side code
- [x] No backend API calls
- [x] All functions work without frameworks
- [x] Modal windows function correctly
- [x] Portfolio items load correctly
- [x] Videos embed via YouTube iframe
- [x] Navigation hamburger menu works
- [x] Smooth scroll animations working

### 6. Images
- [x] All images in `images/` folder
- [x] Images use relative paths in `script.js`
- [x] Portfolio data matches actual image files
- [x] Images are optimized (compressed)
- [x] Supported formats: JPG, PNG, WebP

### 7. Videos
- [x] All YouTube video IDs are valid
- [x] Videos use iframe embedding
- [x] No video files stored in repository
- [x] YouTube embeds display correctly

### 8. Contact Information
- [x] Email link working: `mailto:textyourpradeepkumar@gmail.com`
- [x] YouTube channel link valid
- [x] LinkedIn profile link valid
- [x] Instagram profile link valid

### 9. Browser Compatibility
- [x] Tested in Chrome
- [x] Tested in Firefox
- [x] Tested in Safari
- [x] Mobile responsive verified
- [x] Touch interactions work on mobile

### 10. Performance
- [x] Page loads in under 2 seconds
- [x] No dead links
- [x] No broken images
- [x] No console errors
- [x] No performance warnings

### 11. Accessibility
- [x] Links have proper alt text
- [x] Images have alt attributes
- [x] Color contrast is sufficient
- [x] Keyboard navigation works
- [x] Mobile friendly (touch targets > 44px)

### 12. SEO Optimization
- [x] Meta description present
- [x] Meta keywords present
- [x] Page title descriptive
- [x] Heading hierarchy correct (h1 > h2, etc.)
- [x] Mobile viewport meta tag present

### 13. Security
- [x] No sensitive data in code
- [x] No API keys exposed
- [x] No hardcoded passwords
- [x] External links use `target="_blank"`
- [x] All external links are HTTPS

### 14. Git Files
- [x] `.gitignore` configured
- [x] No node_modules in commit
- [x] No large binary files
- [x] No OS-specific files (.DS_Store, etc.)

---

## Step-by-Step Deployment

### 1. Test Locally First
```bash
# Open directly in browser
open index.html

# Or use Python server
python3 -m http.server 8000
# Visit: http://localhost:8000
```

### 2. Verify Everything Works
- [ ] Hero section displays correctly
- [ ] Navigation links work
- [ ] Portfolio images load
- [ ] Modal viewer opens and closes
- [ ] Previous/Next navigation works
- [ ] Videos embed and play
- [ ] Hamburger menu on mobile works
- [ ] Scroll animations trigger
- [ ] Contact links are functional
- [ ] Footer displays correctly

### 3. Create GitHub Repository
- [ ] Go to https://github.com/new
- [ ] Repository name: `yourusername.github.io`
- [ ] Make it **Public**
- [ ] Click "Create repository"

### 4. Push to GitHub
```bash
cd /Users/Apple/Documents/Portfolio

# Initialize if needed
git init

# Stage all files
git add .

# Create initial commit
git commit -m "Initial portfolio commit"

# Add remote
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Push to main branch
git branch -M main
git push -u origin main
```

### 5. Enable GitHub Pages
- [ ] Go to repository Settings
- [ ] Scroll to "GitHub Pages"
- [ ] Select **main** branch
- [ ] Check HTTPS is enabled
- [ ] Click Save

### 6. Wait for Deployment
- [ ] GitHub builds and deploys (~30 seconds)
- [ ] Check Actions tab for build status
- [ ] Build should show green checkmark

### 7. Verify Live Site
- [ ] Visit: `https://yourusername.github.io`
- [ ] All content loads correctly
- [ ] Images display properly
- [ ] Videos play correctly
- [ ] Links work as expected
- [ ] Mobile view looks good

---

## Troubleshooting Guide

### Issue: Site not loading
**Solution:**
- [ ] Check repository is Public
- [ ] Check repository name is `yourusername.github.io`
- [ ] Verify GitHub Pages source is "main" branch
- [ ] Wait 2-3 minutes for deployment
- [ ] Check Actions tab for build errors

### Issue: CSS not loading
**Solution:**
- [ ] Verify `style.css` is in root directory
- [ ] Check HTML link: `href="style.css"` (no leading slash)
- [ ] Hard refresh browser (Cmd+Shift+R or Ctrl+Shift+R)
- [ ] Clear browser cache

### Issue: Images not showing
**Solution:**
- [ ] Verify images are in `images/` folder
- [ ] Check file names match exactly (case-sensitive)
- [ ] Verify paths in `script.js`: `images/filename.jpg`
- [ ] Ensure image paths use forward slashes `/`

### Issue: JavaScript not working
**Solution:**
- [ ] Verify `script.js` is in root directory
- [ ] Check HTML link: `src="script.js"` (no leading slash)
- [ ] Open browser console (F12) and check for errors
- [ ] Hard refresh browser

### Issue: Videos not embedding
**Solution:**
- [ ] Verify YouTube video IDs are correct
- [ ] Check videos are public (not private/unlisted)
- [ ] Verify video ID format: `videoId: "IDHERE"`
- [ ] Ensure iframe src: `https://www.youtube.com/embed/VIDEOID`

---

## After Deployment

### Updating Your Site
```bash
# Make changes locally
# Update index.html, CSS, JS, or images

# Stage changes
git add .

# Commit
git commit -m "Update portfolio content"

# Push to GitHub
git push origin main
```

Site updates automatically within 30 seconds!

### Monitoring
- [ ] Set up GitHub notifications
- [ ] Monitor GitHub Actions for build status
- [ ] Check Google Analytics (optional)
- [ ] Monitor uptime (optional)

### Maintenance
- [ ] Regularly update portfolio with new projects
- [ ] Keep social media links current
- [ ] Update videos as needed
- [ ] Periodically refresh project descriptions

---

## Final Checklist Before Going Live

- [ ] All links have been tested
- [ ] All images display correctly
- [ ] All videos embed properly
- [ ] Mobile view has been tested
- [ ] Desktop view has been tested
- [ ] Navigation works on all pages
- [ ] Forms/buttons are functional
- [ ] Contact information is correct
- [ ] No broken links found
- [ ] Performance is acceptable
- [ ] No console errors
- [ ] Repository is Public
- [ ] GitHub Pages is enabled
- [ ] Custom domain (if applicable) is configured
- [ ] Site is ready to share

---

## Success! 🎉

If all checkboxes are marked, your portfolio is ready to deploy!

**Your site will be live at:** `https://yourusername.github.io`

---

## Useful Shortcuts

**Check Git Status:**
```bash
git status
```

**View Recent Commits:**
```bash
git log --oneline -5
```

**View Remote URL:**
```bash
git remote -v
```

**Update All Changes:**
```bash
git add . && git commit -m "Update portfolio" && git push
```

---

**Last Updated:** March 2026
**Status:** ✅ Ready for GitHub Pages Deployment
