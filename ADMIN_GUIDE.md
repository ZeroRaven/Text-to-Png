# Admin Guide: Managing Pre-installed Fonts

This guide explains how to add, manage, and deploy pre-installed fonts for all users.

## 📚 What are Pre-installed Fonts?

Pre-installed fonts are server-hosted font files that are available to all users without requiring them to upload fonts. Unlike custom font upload (which is session-based and client-side), pre-installed fonts:

✅ **Persist across sessions** - Always available
✅ **Available to all users** - No upload needed
✅ **Curated by admin** - You control what's available
✅ **Fast loading** - Hosted alongside the app
✅ **Perfect for popular fonts** - Krutidev, DevLys, Chanakya, etc.

## 🚀 How to Add a Pre-installed Font

### Step 1: Get the Font File

Download or obtain the font file in one of these formats:
- `.ttf` (TrueType Font) - Most common
- `.otf` (OpenType Font) - Modern format
- `.woff` (Web Open Font Format) - Optimized for web
- `.woff2` (WOFF 2.0) - Best compression

**Popular sources:**
- Font Library (https://fontlibrary.org/)
- BhashaIndia
- Indic Fonts Archive
- Or any legally obtained font file

**⚠️ Important:** Ensure you have the legal right to distribute the font!

### Step 2: Add Font File to Directory

1. Copy your font file to: `public/fonts/`
   ```
   public/
   └── fonts/
       ├── README.md
       ├── krutidev-010.ttf        ← Add your font here
       ├── devlys-010.ttf
       └── chanakya.ttf
   ```

2. **Name the file clearly** (lowercase, no spaces):
   - Good: `krutidev-010.ttf`, `devlys.woff`, `chanakya.otf`
   - Bad: `Kruti Dev 010.TTF`, `My Font.ttf`

### Step 3: Register Font in Configuration

Open `src/preinstalledFonts.js` and add your font to the `PREINSTALLED_FONTS` array:

```javascript
export const PREINSTALLED_FONTS = [
  // Existing fonts...
  { name: 'Krutidev 010', filename: 'krutidev-010.ttf', category: 'Traditional' },
  { name: 'DevLys 010', filename: 'devlys-010.ttf', category: 'Traditional' },
  
  // Add your new font here:
  { name: 'Chanakya', filename: 'chanakya.ttf', category: 'Traditional' },
  { name: 'Ananda Lipi', filename: 'ananda.ttf', category: 'Calligraphy' },
];
```

**Field explanation:**
- `name` - Display name shown to users (can have spaces, capitals)
- `filename` - Exact filename in `public/fonts/` directory
- `category` - Group the font belongs to (see categories below)

### Step 4: Use Existing or Add New Category

**Existing categories** (defined in `PREINSTALLED_CATEGORIES`):
- `'All Fonts'` - Shows all fonts (always available)
- `'Traditional'` - Classic typing fonts (Krutidev, DevLys, Chanakya)
- `'Calligraphy'` - Artistic handwritten fonts
- `'Professional'` - Business and formal documents
- `'Sanskrit'` - Fonts optimized for Sanskrit
- `'Handwritten'` - Personal, casual styles

**To add a new category:**

1. Open `src/preinstalledFonts.js`
2. Add to `PREINSTALLED_CATEGORIES` array:

```javascript
export const PREINSTALLED_CATEGORIES = [
  'All Fonts',
  'Traditional',
  'Calligraphy',
  'Professional',
  'Sanskrit',
  'Handwritten',
  'Modern',  // ← Add your new category
];
```

3. Use it in font registration:
```javascript
{ name: 'My Font', filename: 'myfont.ttf', category: 'Modern' },
```

### Step 5: Test Locally

1. Save all changes
2. Start dev server: `npm run dev`
3. Open app in browser
4. Click **Font Source** → **Pre-installed**
5. Select your category
6. Choose your font from the dropdown
7. Type some text to verify it renders correctly

### Step 6: Deploy

#### For GitHub Pages:

1. Build the app:
   ```bash
   npm run build
   ```

2. The `dist` folder will contain:
   ```
   dist/
   ├── index.html
   ├── assets/
   └── fonts/          ← Your fonts are included!
       ├── krutidev-010.ttf
       ├── devlys-010.ttf
       └── chanakya.ttf
   ```

3. Deploy `dist` folder to GitHub Pages

#### For Vercel:

1. Push to GitHub (including `public/fonts/` directory)
2. Connect repo to Vercel
3. Deploy - fonts are automatically included

## 📋 Example: Adding Krutidev 010

Let's walk through a complete example:

### 1. Download font
Get `krutidev-010.ttf` from a font website

### 2. Add to directory
Copy to `public/fonts/krutidev-010.ttf`

### 3. Register in config
Edit `src/preinstalledFonts.js`:

```javascript
export const PREINSTALLED_FONTS = [
  { 
    name: 'Krutidev 010', 
    filename: 'krutidev-010.ttf', 
    category: 'Traditional' 
  },
  // ... other fonts
];
```

### 4. Test
```bash
npm run dev
```
- Open browser
- Select "Pre-installed" font source
- Choose "Traditional" category
- Select "Krutidev 010"
- Type: नमस्ते
- Should render in Krutidev font

### 5. Deploy
```bash
npm run build
# Deploy dist/ folder
```

## 🎯 Best Practices

### Font Selection
- ✅ Choose fonts with proper Devanagari character coverage
- ✅ Test with various characters: consonants, vowels, matras, conjuncts
- ✅ Include popular fonts users expect (Krutidev, DevLys, Chanakya)
- ✅ Organize fonts into logical categories

### File Management
- ✅ Use lowercase filenames without spaces
- ✅ Keep fonts in `public/fonts/` only
- ✅ Don't nest folders inside `fonts/`
- ✅ Use descriptive, clear names

### Performance
- ✅ Prefer `.woff2` format (best compression)
- ✅ Don't add too many fonts (impacts build size)
- ✅ Remove unused fonts periodically
- ⚠️ Large fonts (>1MB each) will slow down initial page load

### Legal
- ✅ Only use fonts you have rights to distribute
- ✅ Check font licenses (Open Font License, GPL, etc.)
- ✅ Give credit to font creators if required
- ⚠️ Commercial fonts may require special licensing

## 🔧 Troubleshooting

### Font doesn't appear in dropdown
**Check:**
- Is font file in `public/fonts/` directory?
- Is filename in `preinstalledFonts.js` exactly matching file?
- Case sensitivity: `Krutidev.ttf` ≠ `krutidev.ttf`
- Did you restart dev server after changes?

### Font appears but doesn't render
**Check:**
- Is it a valid Devanagari font?
- Does file format work? Try converting to `.woff2`
- Check browser console for loading errors
- Test with simple text: नमस्ते

### Font looks strange/broken
**Check:**
- Font weight compatibility - some fonts only support specific weights
- Try setting Font Weight to 400 (Regular)
- Font might not support all Unicode Devanagari characters
- Try a different font file or format

### Build/Deploy issues
**Check:**
- `public/fonts/` folder included in git commit?
- `.gitignore` not excluding fonts?
- Build succeeded without errors?
- Fonts in `dist/fonts/` after build?

## 📁 File Structure Reference

```
Text to Png/
├── public/
│   └── fonts/                    ← Font files directory
│       ├── README.md
│       ├── krutidev-010.ttf
│       ├── devlys-010.ttf
│       └── chanakya.ttf
├── src/
│   ├── App.jsx                   ← Main app (uses fonts)
│   ├── preinstalledFonts.js      ← Font configuration ⚙️
│   └── ...
├── ADMIN_GUIDE.md                ← This file
├── README.md                     ← User documentation
└── package.json
```

## 🎨 Sample Font Collections

### Minimal Collection (5-10 fonts)
- Krutidev 010, 011
- DevLys 010
- Chanakya
- Ananda
- Sanskrit 2003

### Standard Collection (15-20 fonts)
Add to minimal:
- Walkman Chanakya
- Priya
- AartiDev
- Shusha
- Minno Gopi

### Comprehensive Collection (30+ fonts)
Add all popular variants:
- Krutidev series (010-100)
- DevLys series (010-030)
- Multiple calligraphy fonts
- Modern digital fonts
- Regional variants

## 📞 Support

For issues or questions:
1. Check [README.md](README.md) for user documentation
2. See [CUSTOM_FONTS_GUIDE.md](CUSTOM_FONTS_GUIDE.md) for font sources
3. Review this ADMIN_GUIDE.md
4. Check browser console for errors

---

Happy font managing! Your users will love having instant access to popular Devanagari fonts! 🎉
