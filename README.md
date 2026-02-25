# EcoTransit - Smart Recycling to Transit App

A modern landing page for an eco-friendly transit solution that converts recyclables into transit credits. Built with AMD Ryzen AI for edge computing.

## 🚀 Quick Start

### Option 1: Open Directly in Browser
Simply open `index.html` in your web browser:
```
double-click index.html
```

### Option 2: Local Development Server
Run a simple HTTP server to view the app:

**Using Python:**
```
bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000
```

**Using Node.js:**
```
bash
# If you have http-server installed
npx http-server

# Then open the URL shown
```

## 🌐 Deployment Options

### 1. GitHub Pages (Free)
1. Create a GitHub repository
2. Upload `index.html`, `style.css`, and `script.js`
3. Go to Repository Settings → Pages
4. Select "main" branch and save
5. Your site will be live at `https://yourusername.github.io/repo-name`

### 2. Netlify (Free)
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag and drop the folder containing your 3 files
3. Your site is live instantly
4. Optional: Connect to GitHub for automatic deployments

### 3. Vercel (Free)
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project folder
3. Follow the prompts
4. Get your live URL

### 4. Cloudflare Pages (Free)
1. Go to Cloudflare Dashboard → Pages
2. Connect your GitHub repository
3. Set build command: (leave empty)
4. Set output directory: (leave empty)
5. Deploy

## 📁 Project Structure

```
├── index.html      # Main HTML file
├── style.css       # All styles
├── script.js       # Demo functionality
└── README.md       # This file
```

## ✨ Features

- **Interactive Demo**: Try the smart bin simulation
- **Real-time Updates**: Transit card balance, transaction logs
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Smooth Animations**: Polished user experience
- **AMD Ryzen AI Integration**: Showcase edge computing capabilities

## 🔧 Customization

### Change Rates
Edit `script.js` to modify recycling rates:
```
javascript
const RATES = {
    bottle: 5,    // Change this value
    can: 2,       // Change this value
    trash: 0
};
```

### Change Colors
Edit `style.css` CSS variables:
```
css
:root {
    --primary-color: #00D4AA;  /* Change this */
    --accent-color: #FF6B35;   /* Change this */
}
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 📄 License

MIT License - Feel free to use for your project!

---

Built for AMD Slingshot Hackathon 🚀
