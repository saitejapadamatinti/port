# Portfolio Setup Guide

## Quick Start Guide

Follow these steps to get your portfolio up and running:

### 1. Prerequisites
Make sure you have the following installed:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

### 2. Installation Steps

#### Step 1: Navigate to the project folder
```bash
cd portfolio-app
```

#### Step 2: Install dependencies
```bash
npm install
```
or if you prefer yarn:
```bash
yarn install
```

#### Step 3: Start the development server
```bash
npm start
```
or with yarn:
```bash
yarn start
```

#### Step 4: View your portfolio
Open your browser and go to: **http://localhost:3000**

The page will automatically reload when you make changes to the code.

### 3. Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### 4. Customization Tips

#### Update Personal Information:
- **Hero Section**: Edit `src/components/Hero.jsx`
- **About Section**: Edit `src/components/About.jsx`
- **Projects**: Edit `src/components/Projects.jsx`
- **Skills**: Edit `src/components/Skills.jsx`
- **Education**: Edit `src/components/Education.jsx`
- **Contact Info**: Edit `src/components/Contact.jsx`

#### Change Colors:
- Modify the color scheme in `tailwind.config.js`
- Primary colors: Indigo, Purple, Pink

### 5. Deployment Options

#### Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy!

#### Netlify
1. Run `npm run build`
2. Drag and drop the `build` folder to [netlify.com](https://netlify.com)

#### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

### 6. Troubleshooting

#### Port already in use:
If port 3000 is busy, the app will prompt you to use a different port.

#### Dependencies not installing:
Try deleting `node_modules` and `package-lock.json`, then run `npm install` again.

#### Build errors:
Make sure you're using Node.js version 14 or higher: `node --version`

### 7. Project Structure

```
portfolio-app/
├── public/                 # Static files
│   └── index.html         # HTML template
├── src/
│   ├── components/        # React components
│   │   ├── Navigation.jsx # Top navigation
│   │   ├── Hero.jsx       # Landing section
│   │   ├── About.jsx      # About me
│   │   ├── Projects.jsx   # Project showcase
│   │   ├── Skills.jsx     # Skills display
│   │   ├── Education.jsx  # Education info
│   │   ├── Contact.jsx    # Contact form
│   │   └── Footer.jsx     # Footer section
│   ├── styles/
│   │   └── globals.css    # Global styles
│   ├── App.jsx            # Main component
│   └── index.js           # Entry point
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind config
└── README.md             # Documentation
```

### 8. Need Help?

- Check the README.md for detailed documentation
- Review the component files for examples
- All components are well-commented for easy understanding

---

**Happy Coding! 🚀**

Built with ❤️ using React and Tailwind CSS
