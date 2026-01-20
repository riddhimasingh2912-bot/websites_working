# ClouderaLabs Website

**Varanasi's Premier AI & Cloud Computing Training Institute**

[![Website](https://img.shields.io/badge/Website-clouderalabs.com-blue)](https://clouderalabs.com)
[![Location](https://img.shields.io/badge/Location-Varanasi,%20India-green)](https://maps.google.com)
[![License](https://img.shields.io/badge/License-Proprietary-red)]()

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Website Structure & Lineage](#website-structure--lineage)
4. [Sales Pitch](#sales-pitch)
5. [Operational Guide](#operational-guide)
6. [How to Update Content](#how-to-update-content)
7. [Examples: Changing Text](#examples-changing-text)
8. [Examples: Updating Images](#examples-updating-images)
9. [Deployment](#deployment)
10. [Contact](#contact)

---

## 🎯 Overview

ClouderaLabs is an IT training institute based in **Varanasi, Uttar Pradesh, India**, specializing in:

- **Artificial Intelligence & Machine Learning**
- **Cloud Computing (AWS, Azure, GCP)**
- **Python Programming & Data Science**
- **DevOps Engineering**
- **SQL & Database Management**

### Key Offerings
| Program | Duration | Mode |
|---------|----------|------|
| Industrial Training | 6 Months | Offline/Online |
| Internship Program | 3-6 Months | Hybrid |
| Short-term Courses | 4-12 Weeks | Flexible |

### Contact Information
- **Address:** Balaji Colony, Sammne Ghat, Lanka, Varanasi - 221005
- **Phone:** +91-7079316656
- **Email:** neeraj@clouderalabs.com
- **Hours:** Sunday to Saturday, 8:00 AM - 9:00 PM

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLOUDFLARE CDN                               │
│                    (DNS + SSL + DDoS Protection)                     │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      CLOUDFLARE TUNNEL                               │
│              (Secure connection without port forwarding)             │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         DOCKER HOST                                  │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    docker-compose.yml                        │    │
│  │  ┌─────────────────────┐    ┌─────────────────────────────┐ │    │
│  │  │   Apache HTTPD      │    │    Cloudflared Tunnel       │ │    │
│  │  │   (Web Server)      │◄───│    (Reverse Proxy)          │ │    │
│  │  │   Port: 80          │    │                             │ │    │
│  │  └─────────────────────┘    └─────────────────────────────┘ │    │
│  │            │                                                 │    │
│  │            ▼                                                 │    │
│  │  ┌─────────────────────────────────────────────────────┐    │    │
│  │  │              VOLUME MOUNTS                           │    │    │
│  │  │  • /website/htdocs → /usr/local/apache2/htdocs      │    │    │
│  │  │  • /website/conf   → /usr/local/apache2/conf        │    │    │
│  │  │  • /website/logs   → /usr/local/apache2/logs        │    │    │
│  │  └─────────────────────────────────────────────────────┘    │    │
│  └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

### Technology Stack

| Component | Technology | Purpose |
|-----------|------------|---------|
| Web Server | Apache HTTPD 2.4 | Serves static HTML/CSS/JS |
| Containerization | Docker + Docker Compose | Portable deployment |
| Tunnel | Cloudflare Tunnel | Secure external access |
| CDN | Cloudflare | Caching, SSL, DDoS protection |
| Frontend | HTML5, CSS3, JavaScript | User interface |
| Icons | Font Awesome 6.4 | UI icons |
| Fonts | Google Fonts (Inter, Playfair) | Typography |

---

## 🗂️ Website Structure & Lineage

### Directory Structure
```
/opt/clouderalabs/
├── docker-compose.yml          # Container orchestration
├── start.sh                    # Start all services
├── stop.sh                     # Stop all services
├── restart.sh                  # Restart services
├── status.sh                   # Check service status
├── logs.sh                     # View logs
├── backup.sh                   # Backup script
├── update-website.sh           # Deployment script
│
├── website/
│   ├── htdocs/                 # 🌐 WEBSITE ROOT
│   │   ├── index.html          # Homepage
│   │   ├── about.html          # About page
│   │   ├── career-guide.html   # Career guide
│   │   ├── trainers.html       # Team/Trainers
│   │   ├── blogs.html          # Blog listing
│   │   ├── faqs.html           # FAQs
│   │   ├── free-resources.html # Resources
│   │   ├── internship-varanasi.html  # SEO Landing Page
│   │   │
│   │   ├── blog-artificial-intelligence.html
│   │   ├── blog-cloud-computing.html
│   │   ├── blog-python.html
│   │   ├── blog-sql.html
│   │   │
│   │   ├── privacy-policy.html
│   │   ├── terms-of-service.html
│   │   ├── refund-policy.html
│   │   ├── cookie-policy.html
│   │   │
│   │   ├── robots.txt          # SEO: Search engine directives
│   │   ├── sitemap.xml         # SEO: Page index for Google
│   │   │
│   │   ├── css/
│   │   │   ├── style.css       # Main stylesheet
│   │   │   ├── about.css
│   │   │   ├── blog-post.css
│   │   │   ├── blogs.css
│   │   │   ├── career.css
│   │   │   ├── faqs.css
│   │   │   ├── legal.css
│   │   │   ├── resources.css
│   │   │   └── trainers.css
│   │   │
│   │   ├── js/
│   │   │   └── script.js       # Main JavaScript
│   │   │
│   │   └── images/             # Image assets
│   │       └── logo.png
│   │
│   ├── conf/                   # Apache configuration
│   │   ├── httpd.conf
│   │   ├── mime.types
│   │   └── extra/
│   │
│   └── logs/                   # Apache logs
│
├── cloudflared/                # Tunnel configuration
├── config/                     # Docker inspect exports
├── data/                       # Persistent data
└── logs/                       # Application logs
```

### Page Lineage Map

```
                                    ┌──────────────┐
                                    │  index.html  │
                                    │  (Homepage)  │
                                    └──────┬───────┘
                                           │
           ┌───────────────┬───────────────┼───────────────┬───────────────┐
           │               │               │               │               │
           ▼               ▼               ▼               ▼               ▼
    ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    │ about.html  │ │ #courses    │ │ #services   │ │ blogs.html  │ │career-guide │
    │   (About)   │ │ (Curriculum)│ │ (Services)  │ │   (Blogs)   │ │   (.html)   │
    └──────┬──────┘ └─────────────┘ └─────────────┘ └──────┬──────┘ └─────────────┘
           │                                               │
           │                                               │
           ▼                               ┌───────────────┼───────────────┐
    ┌─────────────┐                        │               │               │
    │trainers.html│                        ▼               ▼               ▼
    │ (Trainers)  │                 ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
    └─────────────┘                 │blog-ai.html │ │blog-cloud   │ │blog-python  │
                                    │             │ │  .html      │ │  .html      │
                                    └─────────────┘ └─────────────┘ └─────────────┘

    FOOTER LINKS (All Pages)
    ────────────────────────
    ├── faqs.html
    ├── free-resources.html
    ├── privacy-policy.html
    ├── terms-of-service.html
    ├── refund-policy.html
    └── cookie-policy.html

    SEO LANDING PAGE (Standalone)
    ─────────────────────────────
    └── internship-varanasi.html  (Targets: "internship in Varanasi" searches)
```

### URL Structure

| Page | URL | Purpose |
|------|-----|---------|
| Homepage | `https://clouderalabs.com/` | Main landing page |
| About | `https://clouderalabs.com/about.html` | Company info |
| Career Guide | `https://clouderalabs.com/career-guide.html` | Career roadmap |
| Trainers | `https://clouderalabs.com/trainers.html` | Team profiles |
| Blogs | `https://clouderalabs.com/blogs.html` | Blog listing |
| FAQs | `https://clouderalabs.com/faqs.html` | Common questions |
| Resources | `https://clouderalabs.com/free-resources.html` | Free downloads |
| **Internship Landing** | `https://clouderalabs.com/internship-varanasi.html` | SEO page |
| AI Blog | `https://clouderalabs.com/blog-artificial-intelligence.html` | AI article |
| Cloud Blog | `https://clouderalabs.com/blog-cloud-computing.html` | Cloud article |
| Python Blog | `https://clouderalabs.com/blog-python.html` | Python article |
| SQL Blog | `https://clouderalabs.com/blog-sql.html` | SQL article |

---

## 💼 Sales Pitch

### For Students & Parents

> **"Launch Your IT Career from Varanasi!"**
>
> ClouderaLabs is Varanasi's #1 IT training institute offering **industrial training** and **internship programs** in AI, Cloud Computing, Python, and DevOps.
>
> ✅ **94% Placement Rate** – Our students work at TCS, Infosys, Wipro, startups & more  
> ✅ **40+ Real Projects** – Build a portfolio that impresses recruiters  
> ✅ **Offline + Online** – Flexible learning at our Lanka campus or from home  
> ✅ **Industry Mentors** – Learn from professionals with 15+ years MNC experience  
> ✅ **Affordable Fees** – Quality training at Varanasi-friendly prices  
>
> **Ideal for:** B.Tech, BCA, MCA students | BHU/IIT BHU students | Career switchers
>
> 📞 Call Now: **+91-7079316656**  
> 📍 Visit: **Balaji Colony, Sammne Ghat, Lanka, Varanasi**

### For College Partnerships

> **"Partner with ClouderaLabs for Campus Placements"**
>
> We collaborate with engineering colleges across UP to provide:
> - On-campus industrial training programs
> - Placement preparation workshops
> - Guest lectures by industry experts
> - Internship opportunities for final-year students
>
> **Current Partners:** 50+ colleges in Uttar Pradesh

### Unique Selling Points (USPs)

1. **Location Advantage** – Only premium tech training institute in Lanka/BHU area
2. **Hands-on Learning** – 70% practical, 30% theory
3. **Capstone Projects** – Real deployable projects for portfolio
4. **Placement Support** – Resume building, mock interviews, job referrals
5. **Flexible Timings** – Morning, evening & weekend batches
6. **Affordable** – EMI options available

---

## ⚙️ Operational Guide

### Starting the Website

```bash
cd /opt/clouderalabs
./start.sh
```

Or manually:
```bash
docker-compose up -d
```

### Stopping the Website

```bash
cd /opt/clouderalabs
./stop.sh
```

Or manually:
```bash
docker-compose down
```

### Restarting the Website

```bash
cd /opt/clouderalabs
./restart.sh
```

### Checking Status

```bash
cd /opt/clouderalabs
./status.sh
```

Or:
```bash
docker-compose ps
```

### Viewing Logs

```bash
cd /opt/clouderalabs
./logs.sh
```

Or:
```bash
docker-compose logs -f
```

### Creating Backup

```bash
cd /opt/clouderalabs
./backup.sh
```

---

## 📝 How to Update Content

### File Locations

| Content Type | File Location |
|--------------|---------------|
| Homepage content | `/opt/clouderalabs/website/htdocs/index.html` |
| About page | `/opt/clouderalabs/website/htdocs/about.html` |
| Styles | `/opt/clouderalabs/website/htdocs/css/style.css` |
| JavaScript | `/opt/clouderalabs/website/htdocs/js/script.js` |
| Images | `/opt/clouderalabs/website/htdocs/images/` |
| Logo | `/opt/clouderalabs/website/htdocs/images/logo.png` |

### General Workflow

1. **Edit the file** using any text editor
2. **Save the file** – Changes are instant (no restart needed)
3. **Clear browser cache** or hard refresh (Ctrl+Shift+R)
4. **Verify changes** on the live website

### Using sed for Quick Edits

The `sed` command allows you to find and replace text directly from the terminal:

```bash
# Basic syntax
sed -i 's/OLD_TEXT/NEW_TEXT/g' /path/to/file.html

# Options:
# -i    = Edit file in place
# s     = Substitute command
# g     = Global (replace all occurrences)
```

---

## 📌 Examples: Changing Text

### Example 1: Change Phone Number

**Scenario:** Update the contact phone number from `7079316656` to `9876543210`

```bash
# Change phone number across ALL HTML files
cd /opt/clouderalabs/website/htdocs

sed -i 's/7079316656/9876543210/g' *.html

# Verify the change
grep -r "9876543210" *.html
```

**Files affected:**
- index.html (footer, schema markup)
- internship-varanasi.html (contact section)

---

### Example 2: Change Email Address

**Scenario:** Update email from `neeraj@clouderalabs.com` to `info@clouderalabs.com`

```bash
# Change email across ALL HTML files
cd /opt/clouderalabs/website/htdocs

sed -i 's/neeraj@clouderalabs.com/info@clouderalabs.com/g' *.html

# Verify the change
grep -r "info@clouderalabs.com" *.html
```

**Files affected:**
- index.html (schema markup)
- internship-varanasi.html (contact section)

---

### Example 3: Change Address

**Scenario:** Update address to a new location

```bash
# Change the street address
cd /opt/clouderalabs/website/htdocs

# Replace old address with new address
sed -i 's/Balaji Colony, Sammne Ghat, Lanka/New Location, Sigra/g' *.html

# Verify
grep -r "Sigra" *.html
```

**For multi-line address changes, edit the file directly:**

```bash
nano /opt/clouderalabs/website/htdocs/index.html
# Find the address in schema markup and footer
# Make changes manually
# Save with Ctrl+O, Exit with Ctrl+X
```

---

### Example 4: Change Course Duration

**Scenario:** Change "6 Weeks" to "8 Weeks" for Linux course

```bash
cd /opt/clouderalabs/website/htdocs

# Target specific text
sed -i 's/<span><i class="fas fa-clock"><\/i> 6 Weeks<\/span>/<span><i class="fas fa-clock"><\/i> 8 Weeks<\/span>/g' index.html

# Verify
grep -n "8 Weeks" index.html
```

---

### Example 5: Change Hero Title

**Scenario:** Update the main headline on homepage

```bash
cd /opt/clouderalabs/website/htdocs

# Change the hero title
sed -i 's/Industrial Training \& Internship Programs/Best IT Training Institute in Varanasi/g' index.html

# Verify
grep -n "Best IT Training" index.html
```

---

## 🖼️ Examples: Updating Images

### Image Locations

All images are stored in:
```
/opt/clouderalabs/website/htdocs/images/
```

Current images referenced in the website:
- `logo.png` – Site logo
- External images from Unsplash (CDN)

---

### Example 1: Replace the Logo

**Scenario:** Update the website logo

```bash
# Step 1: Backup existing logo
cp /opt/clouderalabs/website/htdocs/images/logo.png /opt/clouderalabs/website/htdocs/images/logo_backup.png

# Step 2: Copy new logo (must be named logo.png)
cp /path/to/new-logo.png /opt/clouderalabs/website/htdocs/images/logo.png

# Step 3: Clear browser cache and refresh
# Press Ctrl+Shift+R in browser
```

**If new logo has different filename:**
```bash
# Copy with original name
cp /path/to/company-logo.png /opt/clouderalabs/website/htdocs/images/company-logo.png

# Update all HTML files to use new filename
cd /opt/clouderalabs/website/htdocs
sed -i 's/images\/logo.png/images\/company-logo.png/g' *.html

# Verify
grep -r "company-logo.png" *.html
```

---

### Example 2: Add a New Hero Image

**Scenario:** Replace the hero section background image

The hero images currently use Unsplash CDN URLs. To use a local image:

```bash
# Step 1: Upload your image
cp /path/to/hero-background.jpg /opt/clouderalabs/website/htdocs/images/hero-background.jpg

# Step 2: Update the HTML to use local image
cd /opt/clouderalabs/website/htdocs

# Replace Unsplash URL with local path
sed -i 's|https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&amp;h=900&amp;fit=crop|images/hero-background.jpg|g' index.html

# Verify
grep -n "hero-background.jpg" index.html
```

---

### Example 3: Update Trainer/Team Photos

**Scenario:** Add or replace trainer profile photos

```bash
# Step 1: Upload trainer images
cp /path/to/trainer1.jpg /opt/clouderalabs/website/htdocs/images/trainer1.jpg
cp /path/to/trainer2.jpg /opt/clouderalabs/website/htdocs/images/trainer2.jpg

# Step 2: Edit trainers.html to reference local images
nano /opt/clouderalabs/website/htdocs/trainers.html

# Find lines like:
# <img src="https://images.unsplash.com/..." alt="Trainer Name">

# Replace with:
# <img src="images/trainer1.jpg" alt="Trainer Name">

# Step 3: Save and verify
```

**Using sed for bulk replacement:**
```bash
cd /opt/clouderalabs/website/htdocs

# Replace specific Unsplash image with local
sed -i 's|https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400|images/trainer1.jpg|g' trainers.html
```

---

### Example 4: Add Course Thumbnail Images

**Scenario:** Add custom images for course cards

```bash
# Step 1: Upload course images
cp /path/to/ai-course.jpg /opt/clouderalabs/website/htdocs/images/ai-course.jpg
cp /path/to/cloud-course.jpg /opt/clouderalabs/website/htdocs/images/cloud-course.jpg
cp /path/to/python-course.jpg /opt/clouderalabs/website/htdocs/images/python-course.jpg

# Step 2: Update index.html course section
cd /opt/clouderalabs/website/htdocs

# Replace AI course image
sed -i 's|https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&amp;h=400&amp;fit=crop|images/ai-course.jpg|g' index.html

# Replace Cloud course image  
sed -i 's|https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&amp;h=400&amp;fit=crop|images/cloud-course.jpg|g' index.html

# Replace Python course image
sed -i 's|https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=600&amp;h=400&amp;fit=crop|images/python-course.jpg|g' index.html

# Verify changes
grep -n "images/.*-course.jpg" index.html
```

---

### Image Best Practices

| Aspect | Recommendation |
|--------|----------------|
| **Format** | Use `.jpg` for photos, `.png` for logos/icons |
| **Size** | Max 200KB per image for fast loading |
| **Dimensions** | Hero: 1920x800px, Cards: 600x400px, Logo: 200x50px |
| **Naming** | Use lowercase, hyphens: `my-image.jpg` |
| **Alt Text** | Always add descriptive alt text for SEO |

**Optimize images before upload:**
```bash
# Install ImageMagick if not present
apt-get install imagemagick

# Resize and compress an image
convert input.jpg -resize 600x400 -quality 80 output.jpg
```

---

## 🚀 Deployment

### Deploy to GitHub

```bash
cd /opt/clouderalabs

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: ClouderaLabs website with SEO optimization"

# Add remote repository (create repo on GitHub first)
git remote add origin https://github.com/YOUR_USERNAME/clouderalabs_website.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Pull Updates from GitHub

```bash
cd /opt/clouderalabs
git pull origin main
```

---

## 📞 Contact

**ClouderaLabs**  
Balaji Colony, Sammne Ghat, Lanka  
Varanasi, Uttar Pradesh - 221005  

📞 Phone: +91-7079316656  
📧 Email: neeraj@clouderalabs.com  
🌐 Website: https://clouderalabs.com  
⏰ Hours: Sunday - Saturday, 8:00 AM - 9:00 PM  

---

## 📄 License

This website and its contents are proprietary to ClouderaLabs. All rights reserved.

---

*Last Updated: January 21, 2026*
