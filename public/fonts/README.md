# Pre-installed Fonts Directory

This directory contains custom Devanagari fonts that are available to all users of the application.

## 📁 Directory Structure

```
public/fonts/
├── Krutidev010.ttf
├── Krutidev011.ttf
├── DevLys010.ttf
├── Chanakya.ttf
├── Ananda.ttf
├── Sanskrit2003.ttf
└── ... (add more fonts here)
```

## 📤 How to Add Fonts

### Step 1: Add Font Files
1. Place your font files (.ttf, .otf, .woff, .woff2) in this `public/fonts/` directory
2. Use descriptive filenames (e.g., `Krutidev010.ttf`, `DevLys010.ttf`)

### Step 2: Register the Font
1. Open `src/preinstalledFonts.js`
2. Add an entry to the `PREINSTALLED_FONTS` array:

```javascript
{
  name: 'Display Name',        // Name shown to users
  filename: 'filename.ttf',    // Exact filename in this folder
  category: 'Category Name'    // Category for organization
}
```

### Step 3: Test
1. Restart the development server
2. Go to Typography → Pre-installed Fonts
3. Your font should appear in the list

## 📝 Recommended Fonts to Include

### Traditional Typing Fonts
- **Krutidev** series (010, 011, 020, etc.)
- **DevLys** series (010-090)
- **Chanakya**
- **Priya**

### Calligraphy & Decorative
- **Ananda** - Elegant calligraphy
- **Kusum** - Decorative
- **Chandas** - Artistic

### Professional Fonts
- **Kruti Dev 010** - Most popular
- **Walkman Chanakya** - Modern bold

### Sanskrit Fonts
- **Sanskrit 2003**
- **Uttara**
- **Shree-Dev**

### Handwritten
- **Minno Gopi** - Popular handwritten
- **Abbasi** - Calligraphic script

## ⚠️ Important Notes

### Font Licensing
- Only include fonts that you have the right to distribute
- Check each font's license before adding it
- For open-source projects, use fonts with permissive licenses (OFL, Apache, MIT, etc.)

### File Formats
- **.ttf** - Most compatible
- **.otf** - Modern OpenType
- **.woff** / **.woff2** - Web-optimized (smaller file size)

### File Naming
- Use simple, descriptive names without spaces
- Example: `Krutidev010.ttf` not `Kruti Dev 010.ttf`

### File Size
- Keep individual fonts under 500KB if possible
- Use .woff2 format for smaller sizes
- Total fonts folder should ideally be under 10MB

## 🔍 Finding Fonts

### Free Sources
- **Font Library** - https://fontlibrary.org/
- **DaFont Hindi** - https://www.dafont.com/theme.php?cat=501
- **1001 Fonts** - https://www.1001fonts.com/devanagari-fonts.html
- **Google Fonts** - (already integrated in app)

### License-Free Government Sources
- Indian government font repositories
- BhashaIndia
- TDIL (Technology Development for Indian Languages)

## 📊 Current Fonts

List your currently installed fonts here for easy reference:

1. Krutidev 010 - Traditional typing
2. Krutidev 011 - Traditional typing
3. DevLys 010 - Professional
4. Chanakya - Traditional
5. Ananda - Calligraphy
6. Sanskrit 2003 - Sanskrit text
7. Walkman Chanakya - Modern bold

(Update this list as you add more fonts)

## 🚀 Deployment

When deploying to:

### GitHub Pages
- Fonts will be served from `/fonts/` directory
- Ensure .ttf, .otf, .woff files are committed to git

### Vercel
- Fonts in `public/` folder are automatically served
- No additional configuration needed

### Other Platforms
- Ensure static files in `public/` are served correctly
- Check MIME types for font files are configured

## 🐛 Troubleshooting

**Font not showing?**
- Check filename matches exactly in `preinstalledFonts.js`
- Verify file is in `public/fonts/` directory
- Check browser console for 404 errors
- Ensure font file isn't corrupted

**Font loads but text doesn't show?**
- Font may not support all Devanagari characters
- Try with simple text first
- Check font supports Unicode Devanagari range (U+0900-U+097F)

---

Happy font collecting! 🎨
