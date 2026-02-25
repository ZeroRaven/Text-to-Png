# Quick Start: Adding Your First Pre-installed Font

This is a 5-minute guide to add your first server-hosted font.

## 🚀 Steps

### 1. Get a Font File (2 minutes)

Download a Devanagari font. Here are trusted sources:

**Option A: Free Popular Fonts**
- Visit: https://www.fontsquirrel.com/fonts/list/language/devanagari
- Or: https://fontlibrary.org/
- Search for: "Krutidev" or "Chanakya" or "DevLys"

**Option B: Already Have Font?**
- If you have a `.ttf`, `.otf`, `.woff`, or `.woff2` file, use it!

### 2. Add Font to Folder (1 minute)

Copy your font file to: **`public/fonts/`**

Example:
```
public/
└── fonts/
    ├── README.md
    └── krutidev-010.ttf  ← Your font here
```

**✅ Tip:** Rename file to lowercase with no spaces: `krutidev-010.ttf`

### 3. Register Font (1 minute)

Open: **`src/preinstalledFonts.js`**

Add your font to the array:

```javascript
export const PREINSTALLED_FONTS = [
  // Add your font here ↓
  {
    name: 'Krutidev 010',           // Name shown to users
    filename: 'krutidev-010.ttf',   // Exact filename in public/fonts/
    category: 'Traditional Typing'  // Category to group under
  },
  
  // Existing sample fonts below...
  {
    name: 'Chanakya',
    filename: 'Chanakya.ttf',
    category: 'Traditional Typing'
  },
  // ...
];
```

**Categories available:**
- `'Traditional Typing'` - Old classic fonts
- `'Professional'` - Newspaper/document fonts
- `'Calligraphy'` - Artistic fonts
- `'Sanskrit'` - Sanskrit text fonts
- `'Modern'` - Contemporary fonts
- `'Handwritten'` - Personal style
- `'Decorative'` - Special effects

### 4. Test (1 minute)

Start dev server:
```bash
npm run dev
```

Open browser, then:
1. Click **Font Source** button
2. Select **"Pre-installed"**
3. Choose your category (e.g., "Traditional Typing")
4. Select your font from dropdown
5. Type some Devanagari text
6. Font should render! ✅

### 5. Deploy (when ready)

Build and deploy:
```bash
npm run build
```

Deploy the `dist/` folder to GitHub Pages or Vercel.

## ✅ Complete Example

Let's add "Chanakya" font:

**1. Download** `Chanakya.ttf`

**2. Copy** to `public/fonts/Chanakya.ttf`

**3. Edit** `src/preinstalledFonts.js`:
```javascript
export const PREINSTALLED_FONTS = [
  {
    name: 'Chanakya',
    filename: 'Chanakya.ttf',
    category: 'Traditional Typing'
  },
];
```

**4. Test**:
```bash
npm run dev
# Open browser → Pre-installed → Traditional Typing → Chanakya
# Type: नमस्ते
```

**5. Done!** 🎉

## ❓ Troubleshooting

**Font not showing?**
- Check filename matches exactly (case-sensitive!)
- Restart dev server after changes
- Check `public/fonts/` has the file

**Font shows but looks broken?**
- Try different font file
- Set Font Weight to 400 (Regular)
- Test with simple text: नमस्ते

**Still stuck?**
- See [ADMIN_GUIDE.md](ADMIN_GUIDE.md) for detailed help
- Check browser console for errors

## 📚 Next Steps

- Add more fonts (repeat steps above)
- Organize fonts into categories
- See [ADMIN_GUIDE.md](ADMIN_GUIDE.md) for advanced features
- See [public/fonts/README.md](public/fonts/README.md) for deployment tips

---

**That's it!** You've added your first pre-installed font! 🚀
