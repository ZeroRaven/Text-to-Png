# Devanagari Text to PNG

A modern, feature-rich React web application that converts Devanagari text into beautiful PNG images with extensive customization options. Features organized font categories, custom font upload, 33+ color palettes, and advanced text effects.

## ✨ Features

### 🎨 Typography (with Collapsible Sections)
- **Categorized Google Fonts** - Fonts organized by style for easy browsing:
  - 🆕 **Modern Sans** - Khand, Akshar, Anek Devanagari, Noto Sans Devanagari, Rajdhani, Hind, Mukta, Cambay
  - 📜 **Traditional Serif** - Noto Serif Devanagari, Tiro Devanagari (Hindi/Marathi/Sanskrit), Eczar, Martel
  - ✍️ **Handwritten** - Kalam, Dekko (Great for personal touch)
  - 🎭 **Display & Decorative** - Baloo 2, Yatra One, Rozha One, Laila, Sumana, Pacifico
  - 🔵 **Rounded & Friendly** - All Baloo variants (Bhai, Bhaijaan, Bhaina, Da, Paaji, Tamma, Tammudu)
  - ⚡ **Clean & Minimal** - Mukta variants, Hind variants, Martel Sans

- **🆕 Custom Font Upload** - Upload your own fonts!
  - Support for .ttf, .otf, .woff, .woff2 formats
  - Perfect for calligraphy fonts (Minno Gopi, Abbasi, etc.)
  - Separate section to avoid overwhelming users
  - Upload once, use across the session

- **🆕 Pre-installed Fonts** - Server-hosted fonts available to all users!
  - Curated collection of popular Devanagari fonts
  - No upload needed - instant access
  - Categorized for easy browsing
  - Perfect for Krutidev, DevLys, Chanakya, and other classic fonts
  - See `public/fonts/README.md` for adding more fonts

- **Font Customization**
  - Font Weight Control (9 options: Thin to Black)
  - Font Size (40-300px)
  - Letter Spacing (0-50px)

### 🌈 Colors & Patterns (33 Palettes!)
- **Extended Color Palettes** - Now with 8 colors each:
  - 🌅 Sunset, Ocean, Forest, Royal, Fire, Candy, Arctic, Retro
  - 💡 Neon, Pastel, Earth, Monochrome, Tropical, Lavender
  - 🌌 Aurora, Desert, Cherry, Mint, Galaxy, Coral, Vintage
  - 🌈 Rainbow, Gold, Silver, Rose, Peacock, Crimson, Emerald
  - 🆕 **Sky Blue, Warm Autumn, Cool Winter, Spring Fresh**
  - 🆕 **Sunset Glow, Deep Purple**
  
- **28 Pattern & Effect Styles** - Organized by category:
  - **Basic** (8 styles)
    - Solid Colors with custom color picker
    - Gradients (Horizontal, Vertical, Diagonal, Diagonal-Reverse, Radial, Radial-Center, Conic)
  - **Decorative** (5 styles)
    - Striped, Striped-Diagonal, Dotted, Checkered, Wave
  - **Rainbow & Special** (4 styles)
    - Rainbow-Horizontal, Rainbow-Vertical, Sunset-Radial, Shimmer
  - **🆕 Popular Effects** (11 trending styles)
    - **Duo Tone** - High contrast two-color effect
    - **Half Tone** - Classic printing dot pattern
    - **Ink Bleed** - Artistic ink-spread effect (FIXED)
    - **Neon Glow** - Bright glowing neon text
    - **Chrome** - Metallic shiny effect
    - **Vintage Print** - Old printing press with grain
    - **Glitch** - Digital RGB split effect
    - **Watercolor** - Soft watercolor painting (FIXED)
    - **Paper Texture** - Realistic paper fiber effect (NEW)
    - **Long Shadow** - Extended shadow depth
    - **3D Extrude** - Three-dimensional effect

- **Dual Color Selection**
  - Palette Mode - Quick access to 8 colors per palette (264+ colors total)
  - Custom Mode - Pick ANY color with color picker or hex input

### ✨ Advanced Effects (Collapsible Section)
- Text Shadow - Customizable blur (0-50px) with color picker
- Text Outline/Stroke - Width (0-20px) with color picker
- Rotation - 0-360 degrees
- Opacity - 0-100% transparency

### 💫 User Experience
- **🆕 Collapsible Sections** - Organized into Typography, Colors & Patterns, Effects
- **🆕 Smart Font Organization** - Categories prevent overwhelming users
- **🆕 Google vs Custom Toggle** - Clear separation between font sources
- Live Preview with transparent background
- One-Click Download as PNG
- Responsive Design
- Single Page App
- Custom styled scrollbars
- Modern gradient UI

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser at `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

## 🎯 How to Use

### Basic Workflow
1. **Enter Text** - Type or paste Devanagari text
2. **Choose Typography Section** - Click to expand
3. **Select Font Source**:
   - **Google Fonts**: Choose a category, then select a font
   - **Pre-installed**: Access curated server-hosted fonts instantly
   - **Custom Fonts**: Upload your .ttf/.otf/.woff font file
4. **Adjust Typography** - Size, weight, letter spacing
5. **Choose Colors Section** - Click to expand
6. **Pick Pattern & Colors**:
   - Browse 4 categories: Basic, Decorative, Rainbow & Special, Popular Effects
   - Choose from 27 different pattern styles
   - Select from 33 color palettes (264+ colors) or use custom color picker
7. **Add Effects (Optional)** - Click Effects section to add shadows, outlines, rotation
8. **Download** - Save your creation as PNG

### Exploring Popular Effects
The **Popular Effects** category includes trending styles with collapsible categories for easier browsing:
- **Duo Tone** - Perfect for modern posters with two contrasting colors
- **Half Tone** - Retro comic book and newspaper printing effect
- **Ink Bleed** - Artistic hand-drawn look with soft edges and transparent fade
- **Neon Glow** - Eye-catching bright glow, great for dark backgrounds
- **Chrome** - Shiny metallic effect for professional designs
- **Vintage Print** - Old-school printing press with texture
- **Glitch** - Digital/tech aesthetic with RGB color split
- **Watercolor** - Soft artistic painting effect with layered transparency
- **Paper Texture** - Realistic paper grain and fiber effect for organic look
- **Long Shadow** - Depth and dimension with extended shadows
- **3D Extrude** - Three-dimensional raised text

**UI Improvements:** Pattern categories are now collapsible! Click category headers to expand/collapse and reduce visual clutter.

### Custom Font Upload
Perfect for special Devanagari fonts like:
- **Calligraphy Fonts** - Artistic, decorative styles
- **Minno Gopi** - Popular handwritten style
- **Abbasi Fonts** - Traditional calligraphic fonts
- **Any other** - .ttf, .otf, .woff, .woff2 formats

**To Upload:**
1. Click "Font Source" → "Custom Fonts"
2. Click "Choose Font File"
3. Select your font file
4. Font appears in dropdown immediately
5. Stays available for the entire session

## 🛠️ Technologies Used

- **React 18** - Modern hooks-based architecture
- **Vite** - Lightning-fast build tool
- **HTML5 Canvas** - High-quality text rendering
- **Google Fonts API** - 40+ Devanagari fonts
- **Pre-installed Fonts** - Server-hosted custom fonts for all users
- **FileReader API** - Custom font upload
- **FontFace API** - Dynamic font loading
- **CSS3** - Gradients, animations, collapsible sections

## 🎨 Design Features

- Khand font in header for authentic Devanagari look
- Purple gradient theme throughout
- Collapsible sections reduce visual clutter
- Organized categorization prevents choice overload
- Custom styled scrollbars
- Smooth transitions and hover effects
- Responsive grid layouts

## 📚 Documentation

- **[EFFECTS_GUIDE.md](EFFECTS_GUIDE.md)** - Complete guide to all 28 pattern & effect styles with tips, use cases, and combinations
- **[CUSTOM_FONTS_GUIDE.md](CUSTOM_FONTS_GUIDE.md)** - Where to find and how to use custom Devanagari fonts
- **[ADMIN_GUIDE.md](ADMIN_GUIDE.md)** - For admins: How to add pre-installed fonts to the server
- **[QUICKSTART_FONTS.md](QUICKSTART_FONTS.md)** - Quick 5-minute guide to adding your first font
- **[public/fonts/README.md](public/fonts/README.md)** - Instructions for the fonts directory

## 📝 Pre-installed vs Custom Fonts

### Pre-installed Fonts (Server-Hosted)
These fonts are hosted on the server and available to all users instantly:
- **Krutidev** - Traditional typewriter style
- **DevLys** - Professional newspaper font
- **Chanakya** - Classic Hindi typing font
- **Sanskrit 2003** - For Sanskrit text
- **Ananda** - Elegant calligraphy
- **Walkman Chanakya** - Bold and clear

**For Admins:** To add more pre-installed fonts, see `public/fonts/README.md`

### Custom Font Upload
Upload any Devanagari font for personal use:
- **Minno Gopi** - Popular handwritten style
- **Abbasi Fonts** - Traditional calligraphic fonts
- **Any .ttf, .otf, .woff, .woff2 file**

## 📝 License

MIT

---

Create stunning Devanagari text images with endless possibilities! Upload your favorite fonts and explore 264+ colors across 33 palettes! 🎉
