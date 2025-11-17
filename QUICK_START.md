# Quick Start Guide — CloudEngine Labs Brochure

## 🚀 Get Started in 3 Steps

### Step 1: Open the Brochure
```bash
open /Users/gsaravanan/Documents/github/cel-brochure/index.html
```
Or simply double-click `index.html` in Finder.

### Step 2: View & Navigate
- Scroll down to see all 8 pages
- Each page fills your screen
- Responsive design works on any device

### Step 3: Export to PDF
1. Press **Cmd+P** (Mac) or **Ctrl+P** (Windows)
2. Click **PDF** dropdown → "Save as PDF"
3. Uncheck "Margins" (or set to "Minimal")
4. ✅ Check "Background graphics" is ON
5. Click **Save**

**Done!** You now have a professional PDF brochure.

---

## 📖 What's Inside (8 Pages)

| Page | Title | Summary |
|------|-------|---------|
| 1 | 📘 **Cover** | "Process-First SDLC Automation… Friday deployments" |
| 2 | ⚠️ **Problem** | Paint points (hero engineers, fragile CI/CD, chaos) |
| 3 | 💡 **Philosophy** | "Process over Tools" + your credibility (12 yrs, CNCF) |
| 4 | 🎯 **Services** | 3 engagement lanes (Consulting / MVP Delivery / Tailored) |
| 5 | 🚀 **Accelerators** | 3 productised assets (SDLC Platform / Blueprint / Playbook) |
| 6 | 🔄 **Journey** | 4-step delivery (Discover → Design → Build → Scale) |
| 7 | ⭐ **Proof** | Testimonials + outcomes (50–70% faster, weekly deploys) |
| 8 | 📞 **Contact** | CTAs: Assessment or Book a Call + contact details |

---

## 🎨 Design Features

✅ **Brand Colors:** Blue (`#0066cc`) + Teal Accent (`#00d4aa`)  
✅ **Icons:** Heroicons (professional SVG set)  
✅ **Business Copy:** Outcomes-focused, not technical jargon  
✅ **Print Ready:** Optimized for PDF with correct colors & spacing  
✅ **Responsive:** Works on desktop, tablet, mobile  

---

## ⚙️ Quick Customizations

### Change Brand Colors
Edit `styles.css`, line ~20:
```css
--primary: #YOUR_BLUE;
--accent: #YOUR_TEAL;
```

### Update Headline
Edit `index.html`, search for page heading, change text:
```html
<h1 class="cover-headline">Your New Headline Here</h1>
```

### Update Contact Info
Edit `index.html`, search "Get in Touch":
```html
<div class="contact-item">
    <strong>Email:</strong> your@email.com
</div>
```

### Add Your Logo
Replace "CloudEngine Labs®" placeholder with `<img src="logo.png" alt="Logo">`

---

## 📁 Files Overview

```
cel-brochure/
├── index.html                    # 8-page brochure (edit content here)
├── styles.css                    # Design system (edit colors, fonts here)
├── README.md                     # Full documentation
├── IMPLEMENTATION_SUMMARY.md     # What was built
├── QUICK_START.md               # This file
└── LICENSE
```

---

## 💾 Export Options

### PDF (Recommended)
- Best for email, sharing, printing
- Use Chrome/Edge for best results
- File size: ~500KB–1MB
- Print method: **Cmd+P → Save as PDF**

### One-Pager (variant)
Keep pages 1, 3, 4, 8 → Delete pages 2, 5, 6, 7

### LinkedIn Carousel
- Print individual pages as PNG
- Crop to 1200×1500px per page
- Upload to LinkedIn

### Web Hosting
- Upload `index.html` + `styles.css` to any web server
- No build process needed
- Ready to share as interactive link

---

## ✨ What Makes This Special

🎯 **Focused Messaging:** "Friday Deployments" hook throughout  
🏗️ **Process-First:** Differentiates from generic DevOps firms  
📊 **Productised:** Not vague consulting, but concrete accelerators  
📈 **Outcome-Driven:** 50–70% faster, 80%+ success rates, etc.  
🎨 **Professional Design:** Consistent, modern, business-ready  
🖨️ **Print-Optimized:** PDF export is flawless  

---

## 🔗 File Locations

```
Project Root: /Users/gsaravanan/Documents/github/cel-brochure/

Access via:
- Finder: Documents → github → cel-brochure
- Terminal: cd ~/Documents/github/cel-brochure
- Browser: Drag index.html to browser
```

---

## 🆘 Troubleshooting

**PDF colors look wrong?**
→ Use Chrome/Edge (Firefox can have color issues)
→ Check "Background graphics" is enabled in print dialog

**Some content is cut off?**
→ Reduce margins to "Minimal" in print dialog
→ Or select "Print backgrounds" option

**Need to change fonts?**
→ Edit `styles.css`, search for `--font-serif`
→ Or modify individual selectors (`h1`, `p`, etc.)

**Want to remove a page?**
→ Delete the entire `<div class="page page-*">` block
→ Pages will flow together

---

## 📞 Support

For full customization guide, see `README.md`  
For detailed implementation info, see `IMPLEMENTATION_SUMMARY.md`

---

**You're all set!** 🎉

1. Open `index.html` in browser
2. Press Cmd+P to export PDF
3. Customize colors/text as needed
4. Share the PDF or host the HTML online

Enjoy your professional brochure! 🚀
