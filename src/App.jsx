import { useState, useRef, useEffect } from 'react';
import { PREINSTALLED_FONTS, PREINSTALLED_CATEGORIES } from './preinstalledFonts';

// Categorized Devanagari Google Fonts
const FONT_CATEGORIES = {
  'Modern Sans': ['Khand', 'Akshar', 'Anek Devanagari', 'Noto Sans Devanagari', 'Rajdhani', 'Hind', 'Mukta', 'Cambay'],
  'Traditional Serif': ['Noto Serif Devanagari', 'Tiro Devanagari Hindi', 'Tiro Devanagari Marathi', 'Tiro Devanagari Sanskrit', 'Eczar', 'Martel'],
  'Handwritten': ['Kalam', 'Dekko'],
  'Display & Decorative': ['Baloo 2', 'Yatra One', 'Rozha One', 'Laila', 'Sumana', 'Pacifico'],
  'Rounded & Friendly': ['Baloo Bhai 2', 'Baloo Bhaijaan 2', 'Baloo Bhaina 2', 'Baloo Da 2', 'Baloo Paaji 2', 'Baloo Tamma 2', 'Baloo Tammudu 2'],
  'Clean & Minimal': ['Mukta Mahee', 'Mukta Malar', 'Mukta Vaani', 'Hind Madurai', 'Hind Siliguri', 'Hind Vadodara', 'Martel Sans']
};

// Color palettes
const COLOR_PALETTES = [
  { name: 'Sunset', colors: ['#FF6B6B', '#FFA500', '#FFD700', '#FF1493', '#FF4500'] },
  { name: 'Ocean', colors: ['#0077BE', '#00B4D8', '#48CAE4', '#90E0EF', '#ADE8F4'] },
  { name: 'Forest', colors: ['#1B4332', '#2D6A4F', '#40916C', '#52B788', '#74C69D'] },
  { name: 'Royal', colors: ['#4A148C', '#6A1B9A', '#8E24AA', '#AB47BC', '#CE93D8'] },
  { name: 'Fire', colors: ['#DC2F02', '#E85D04', '#F48C06', '#FAA307', '#FFBA08'] },
  { name: 'Candy', colors: ['#E63946', '#F77F00', '#FCBF49', '#06FFA5', '#4ECDC4'] },
  { name: 'Arctic', colors: ['#00296B', '#003F88', '#00509D', '#FDC500', '#FFD60A'] },
  { name: 'Retro', colors: ['#FF934F', '#FF6B6B', '#CC5803', '#8338EC', '#3A86FF'] },
  { name: 'Neon', colors: ['#FF00FF', '#00FFFF', '#FFFF00', '#FF00AA', '#00FF00'] },
  { name: 'Pastel', colors: ['#FFB5E8', '#B5DEFF', '#B28DFF', '#FFC6FF', '#FFABAB'] },
  { name: 'Earth', colors: ['#8B4513', '#A0522D', '#CD853F', '#DEB887', '#D2691E'] },
  { name: 'Monochrome', colors: ['#000000', '#404040', '#808080', '#C0C0C0', '#E0E0E0'] },
  { name: 'Tropical', colors: ['#06FFA5', '#FFD166', '#EF476F', '#118AB2', '#073B4C'] },
  { name: 'Lavender', colors: ['#7209B7', '#B5179E', '#F72585', '#4CC9F0', '#4361EE'] },
  { name: 'Aurora', colors: ['#00FFC8', '#00E4FF', '#7B2CBF', '#E0AAFF', '#C77DFF'] },
  { name: 'Desert', colors: ['#E76F51', '#F4A261', '#E9C46A', '#2A9D8F', '#264653'] },
  { name: 'Cherry', colors: ['#D00000', '#DC2F02', '#E85D04', '#F48C06', '#FAA307'] },
  { name: 'Mint', colors: ['#70E000', '#38B000', '#008000', '#007200', '#006400'] },
  { name: 'Galaxy', colors: ['#120136', '#6A0572', '#AB83A1', '#F4F4F4', '#EEEEEE'] },
  { name: 'Coral', colors: ['#FF6B6B', '#FFE66D', '#4ECDC4', '#1A535C', '#FF6F59'] },
  { name: 'Vintage', colors: ['#C1666B', '#D4A5A5', '#48A9A6', '#E4DFDA', '#D4B483'] },
  { name: 'Rainbow', colors: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'] },
  { name: 'Gold', colors: ['#FFD700', '#FFA500', '#FF8C00', '#DAA520', '#B8860B'] },
  { name: 'Silver', colors: ['#C0C0C0', '#D3D3D3', '#A9A9A9', '#808080', '#696969'] },
  { name: 'Rose', colors: ['#FF1654', '#FF6B9D', '#C5299B', '#D4A5A5', '#FFB3C1'] },
  { name: 'Peacock', colors: ['#00CED1', '#20B2AA', '#008B8B', '#006B6B', '#004D4D'] },
  { name: 'Crimson', colors: ['#8B0000', '#A52A2A', '#DC143C', '#FF0000', '#FF6347'] },
  { name: 'Emerald', colors: ['#50C878', '#00A86B', '#009B7D', '#008B74', '#00715B'] },
  { name: 'Sky Blue', colors: ['#87CEEB', '#00BFFF', '#1E90FF', '#6495ED', '#4169E1', '#B0E0E6', '#ADD8E6', '#E0F6FF'] },
  { name: 'Warm Autumn', colors: ['#8B4513', '#D2691E', '#FF8C00', '#FFA500', '#FFD700', '#CD853F', '#DEB887', '#F5DEB3'] },
  { name: 'Cool Winter', colors: ['#4A90E2', '#5DADE2', '#85C1E2', '#A9CCE3', '#D4E6F1', '#2E86AB', '#A23B72', '#F18F01'] },
  { name: 'Spring Fresh', colors: ['#98D8C8', '#6BCF7F', '#7FD8BE', '#4ECDC4', '#C7F0D8', '#95E1D3', '#81C784', '#AED581'] },
  { name: 'Sunset Glow', colors: ['#FF6B6B', '#FF8E53', '#FFA07A', '#FFBE76', '#FFD93D', '#FF6F91', '#FF9A9E', '#FAD0C4'] },
  { name: 'Deep Purple', colors: ['#4A148C', '#6A1B9A', '#7B1FA2', '#8E24AA', '#9C27B0', '#AB47BC', '#BA68C8', '#CE93D8'] }
];

// Pattern options organized by category
const PATTERN_CATEGORIES = {
  'Basic': ['solid', 'horizontal-gradient', 'vertical-gradient', 'diagonal-gradient', 'diagonal-reverse', 'radial-gradient', 'radial-center', 'conic-gradient'],
  'Decorative': ['striped', 'striped-diagonal', 'dotted', 'checkered', 'wave'],
  'Rainbow & Special': ['rainbow-horizontal', 'rainbow-vertical', 'sunset-radial', 'shimmer'],
  'Popular Effects': ['duo-tone', 'half-tone', 'ink-bleed', 'neon-glow', 'chrome', 'vintage-print', 'glitch', 'watercolor', 'paper-texture', 'long-shadow', '3d-extrude']
};

// Flattened pattern list for backwards compatibility
const PATTERNS = Object.values(PATTERN_CATEGORIES).flat();

// Helper function to convert hex to rgba
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function App() {
  const [text, setText] = useState('नमस्ते');
  const [font, setFont] = useState('Khand');
  const [fontSource, setFontSource] = useState('google'); // 'google', 'preinstalled', or 'custom'
  const [customFonts, setCustomFonts] = useState([]);
  const [preinstalledCategory, setPreinstalledCategory] = useState('All Fonts');
  const [selectedCategory, setSelectedCategory] = useState('Modern Sans');
  const [fontSize, setFontSize] = useState(120);
  const [fontWeight, setFontWeight] = useState('400');
  const [selectedPalette, setSelectedPalette] = useState(COLOR_PALETTES[0]);
  const [colorIndex, setColorIndex] = useState(0);
  const [customColor, setCustomColor] = useState('#FF6B6B');
  const [useCustomColor, setUseCustomColor] = useState(false);
  const [pattern, setPattern] = useState('solid');
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [shadowBlur, setShadowBlur] = useState(0);
  const [shadowColor, setShadowColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(0);
  const [strokeColor, setStrokeColor] = useState('#000000');
  const [rotation, setRotation] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const [fontLoaded, setFontLoaded] = useState(false);
  const [renderKey, setRenderKey] = useState(0);
  const [expandedSections, setExpandedSections] = useState({ typography: true, colors: true, effects: false });
  const [expandedPatternCategories, setExpandedPatternCategories] = useState({ 'Basic': true, 'Decorative': false, 'Rainbow & Special': false, 'Popular Effects': true });
  const canvasRef = useRef(null);
  const fontInputRef = useRef(null);

  // Trigger re-render whenever settings change
  useEffect(() => {
    setRenderKey(prev => prev + 1);
  }, [selectedPalette, colorIndex, pattern, letterSpacing, shadowBlur, shadowColor, 
      strokeWidth, strokeColor, rotation, opacity, fontSize, fontWeight, customColor, useCustomColor, 
      font, fontSource]);

  // Load Font (Google, Pre-installed, or Custom)
  useEffect(() => {
    if (fontSource === 'custom') {
      setFontLoaded(true);
      return;
    }

    if (fontSource === 'preinstalled') {
      setFontLoaded(false);
      
      // Find the font in preinstalled fonts
      const fontInfo = PREINSTALLED_FONTS.find(f => f.name === font);
      if (fontInfo) {
        const fontUrl = `/fonts/${fontInfo.filename}`;
        const newFont = new FontFace(fontInfo.name, `url(${fontUrl})`);
        
        newFont.load().then((loadedFont) => {
          document.fonts.add(loadedFont);
          setFontLoaded(true);
        }).catch((error) => {
          console.error('Error loading pre-installed font:', error);
          setTimeout(() => setFontLoaded(true), 500);
        });
      } else {
        setFontLoaded(true);
      }
      return;
    }

    setFontLoaded(false); // Reset font loaded state
    
    const link = document.createElement('link');
    link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@100;200;300;400;500;600;700;800;900&display=swap`;
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Wait for the specific font to load
    const timer = setTimeout(() => {
      document.fonts.load(`${fontWeight} ${fontSize}px "${font}"`).then(() => {
        setFontLoaded(true);
      }).catch(() => {
        // Fallback: set loaded after a delay
        setTimeout(() => setFontLoaded(true), 500);
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
    };
  }, [font, fontSize, fontWeight, fontSource]);

  // Handle custom font upload
  const handleFontUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const fontData = e.target.result;
      const fontName = file.name.replace(/\.(ttf|otf|woff|woff2)$/i, '');
      
      // Create a new FontFace
      const newFont = new FontFace(fontName, `url(${fontData})`);
      
      newFont.load().then((loadedFont) => {
        document.fonts.add(loadedFont);
        setCustomFonts(prev => [...prev, fontName]);
        setFont(fontName);
        setFontSource('custom');
        setFontLoaded(true);
      }).catch((error) => {
        console.error('Error loading font:', error);
        alert('Failed to load font. Please try a different file.');
      });
    };
    
    reader.readAsDataURL(file);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const togglePatternCategory = (category) => {
    setExpandedPatternCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  // Render text on canvas
  useEffect(() => {
    if (!fontLoaded || !text || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set font to measure text with letter spacing
    ctx.font = `${fontWeight} ${fontSize}px "${font}"`;
    const metrics = ctx.measureText(text);
    const textWidth = metrics.width + (text.length - 1) * letterSpacing;
    const textHeight = fontSize * 1.5;

    // Set canvas size with extra padding for shadows and rotation
    const padding = Math.max(100, shadowBlur * 3, strokeWidth * 2);
    const canvasSize = Math.max(textWidth, textHeight) + padding * 2;
    canvas.width = canvasSize;
    canvas.height = canvasSize;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Save context state
    ctx.save();

    // Move to center and apply rotation
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);

    // Set font again after transformations
    ctx.font = `${fontWeight} ${fontSize}px "${font}"`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.globalAlpha = opacity;

    const x = 0;
    const y = 0;

    // Apply pattern/gradient
    let fillStyle;
    const colors = selectedPalette.colors;

    switch (pattern) {
      case 'solid':
        fillStyle = useCustomColor ? customColor : colors[colorIndex % colors.length];
        break;
      
      case 'horizontal-gradient':
        fillStyle = ctx.createLinearGradient(-textWidth / 2, 0, textWidth / 2, 0);
        colors.forEach((color, i) => {
          fillStyle.addColorStop(i / (colors.length - 1), color);
        });
        break;
      
      case 'vertical-gradient':
        fillStyle = ctx.createLinearGradient(0, -textHeight / 2, 0, textHeight / 2);
        colors.forEach((color, i) => {
          fillStyle.addColorStop(i / (colors.length - 1), color);
        });
        break;
      
      case 'diagonal-gradient':
        fillStyle = ctx.createLinearGradient(-textWidth / 2, -textHeight / 2, textWidth / 2, textHeight / 2);
        colors.forEach((color, i) => {
          fillStyle.addColorStop(i / (colors.length - 1), color);
        });
        break;
      
      case 'diagonal-reverse':
        fillStyle = ctx.createLinearGradient(textWidth / 2, -textHeight / 2, -textWidth / 2, textHeight / 2);
        colors.forEach((color, i) => {
          fillStyle.addColorStop(i / (colors.length - 1), color);
        });
        break;
      
      case 'radial-gradient':
        fillStyle = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(textWidth, textHeight) / 2);
        colors.forEach((color, i) => {
          fillStyle.addColorStop(i / (colors.length - 1), color);
        });
        break;
      
      case 'radial-center':
        fillStyle = ctx.createRadialGradient(0, 0, fontSize / 4, 0, 0, fontSize);
        colors.forEach((color, i) => {
          fillStyle.addColorStop(i / (colors.length - 1), color);
        });
        break;
      
      case 'conic-gradient':
        // Simulate conic gradient with multiple radial gradients
        fillStyle = ctx.createConicGradient ?
          (() => {
            const gradient = ctx.createConicGradient(0, 0, 0);
            colors.forEach((color, i) => {
              gradient.addColorStop(i / colors.length, color);
            });
            gradient.addColorStop(1, colors[0]);
            return gradient;
          })() :
          ctx.createLinearGradient(-textWidth / 2, 0, textWidth / 2, 0);
        break;
      
      case 'striped':
        const stripeCanvas = document.createElement('canvas');
        stripeCanvas.width = 40;
        stripeCanvas.height = 40;
        const stripeCtx = stripeCanvas.getContext('2d');
        colors.forEach((color, i) => {
          stripeCtx.fillStyle = color;
          stripeCtx.fillRect(0, i * (40 / colors.length), 40, 40 / colors.length);
        });
        fillStyle = ctx.createPattern(stripeCanvas, 'repeat');
        break;
      
      case 'striped-diagonal':
        const diagCanvas = document.createElement('canvas');
        diagCanvas.width = 50;
        diagCanvas.height = 50;
        const diagCtx = diagCanvas.getContext('2d');
        colors.forEach((color, i) => {
          diagCtx.fillStyle = color;
          diagCtx.beginPath();
          diagCtx.moveTo(i * (50 / colors.length), 0);
          diagCtx.lineTo((i + 1) * (50 / colors.length), 0);
          diagCtx.lineTo(50, 50 - i * (50 / colors.length));
          diagCtx.lineTo(50, 50 - (i + 1) * (50 / colors.length));
          diagCtx.lineTo(i * (50 / colors.length), 0);
          diagCtx.fill();
        });
        fillStyle = ctx.createPattern(diagCanvas, 'repeat');
        break;
      
      case 'dotted':
        const dotCanvas = document.createElement('canvas');
        dotCanvas.width = 30;
        dotCanvas.height = 30;
        const dotCtx = dotCanvas.getContext('2d');
        colors.forEach((color, i) => {
          dotCtx.fillStyle = color;
          const angle = (i / colors.length) * Math.PI * 2;
          const dotX = 15 + Math.cos(angle) * 8;
          const dotY = 15 + Math.sin(angle) * 8;
          dotCtx.beginPath();
          dotCtx.arc(dotX, dotY, 3, 0, Math.PI * 2);
          dotCtx.fill();
        });
        fillStyle = ctx.createPattern(dotCanvas, 'repeat');
        break;
      
      case 'checkered':
        const checkCanvas = document.createElement('canvas');
        checkCanvas.width = 40;
        checkCanvas.height = 40;
        const checkCtx = checkCanvas.getContext('2d');
        for (let i = 0; i < 2; i++) {
          for (let j = 0; j < 2; j++) {
            checkCtx.fillStyle = colors[(i + j) % colors.length];
            checkCtx.fillRect(i * 20, j * 20, 20, 20);
          }
        }
        fillStyle = ctx.createPattern(checkCanvas, 'repeat');
        break;
      
      case 'wave':
        fillStyle = ctx.createLinearGradient(-textWidth / 2, -textHeight / 2, textWidth / 2, textHeight / 2);
        for (let i = 0; i <= 20; i++) {
          const colorIdx = Math.floor(Math.abs(Math.sin(i / 3)) * colors.length) % colors.length;
          fillStyle.addColorStop(i / 20, colors[colorIdx]);
        }
        break;
      
      case 'rainbow-horizontal':
        fillStyle = ctx.createLinearGradient(-textWidth / 2, 0, textWidth / 2, 0);
        const rainbow = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'];
        rainbow.forEach((color, i) => {
          fillStyle.addColorStop(i / (rainbow.length - 1), color);
        });
        break;
      
      case 'rainbow-vertical':
        fillStyle = ctx.createLinearGradient(0, -textHeight / 2, 0, textHeight / 2);
        const rainbowV = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'];
        rainbowV.forEach((color, i) => {
          fillStyle.addColorStop(i / (rainbowV.length - 1), color);
        });
        break;
      
      case 'sunset-radial':
        fillStyle = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(textWidth, textHeight));
        const sunset = ['#FFD700', '#FFA500', '#FF6B6B', '#FF1493', '#4A148C'];
        sunset.forEach((color, i) => {
          fillStyle.addColorStop(i / (sunset.length - 1), color);
        });
        break;
      
      case 'shimmer':
        fillStyle = ctx.createLinearGradient(-textWidth / 2, 0, textWidth / 2, 0);
        for (let i = 0; i <= 10; i++) {
          const pos = i / 10;
          const colorIdx = Math.floor(pos * colors.length) % colors.length;
          fillStyle.addColorStop(pos, i % 2 === 0 ? colors[colorIdx] : '#FFFFFF');
        }
        break;
      
      case 'duo-tone':
        // Sharp two-color gradient for high contrast
        fillStyle = ctx.createLinearGradient(-textWidth / 2, -textHeight / 2, textWidth / 2, textHeight / 2);
        const duoColor1 = useCustomColor ? customColor : colors[0];
        const duoColor2 = colors[Math.min(1, colors.length - 1)];
        fillStyle.addColorStop(0, duoColor1);
        fillStyle.addColorStop(0.5, duoColor1);
        fillStyle.addColorStop(0.5, duoColor2);
        fillStyle.addColorStop(1, duoColor2);
        break;
      
      case 'half-tone':
        // Classic printing dot pattern effect
        const halfCanvas = document.createElement('canvas');
        halfCanvas.width = 20;
        halfCanvas.height = 20;
        const halfCtx = halfCanvas.getContext('2d');
        const baseColor = useCustomColor ? customColor : colors[0];
        halfCtx.fillStyle = baseColor;
        halfCtx.fillRect(0, 0, 20, 20);
        // Create halftone dots
        const dotColor = colors[Math.min(1, colors.length - 1)] || '#000000';
        halfCtx.fillStyle = dotColor;
        for (let i = 0; i < 3; i++) {
          for (let j = 0; j < 3; j++) {
            halfCtx.beginPath();
            halfCtx.arc(5 + i * 7, 5 + j * 7, 2, 0, Math.PI * 2);
            halfCtx.fill();
          }
        }
        fillStyle = ctx.createPattern(halfCanvas, 'repeat');
        break;
      
      case 'ink-bleed':
        // Ink-like effect - will be rendered with special technique below
        fillStyle = useCustomColor ? customColor : colors[0];
        break;
      
      case 'neon-glow':
        // Bright neon effect
        fillStyle = useCustomColor ? customColor : colors[0];
        // Glow will be added via shadow in special handling below
        break;
      
      case 'chrome':
        // Metallic chrome effect
        fillStyle = ctx.createLinearGradient(-textWidth / 2, -textHeight / 2, textWidth / 2, textHeight / 2);
        fillStyle.addColorStop(0, '#8C8C8C');
        fillStyle.addColorStop(0.25, '#E8E8E8');
        fillStyle.addColorStop(0.5, '#FFFFFF');
        fillStyle.addColorStop(0.75, '#C0C0C0');
        fillStyle.addColorStop(1, '#707070');
        break;
      
      case 'vintage-print':
        // Vintage printing - will be rendered with special technique below
        fillStyle = useCustomColor ? customColor : colors[0];
        break;
      
      case 'glitch':
        // Digital glitch effect with RGB split
        fillStyle = ctx.createLinearGradient(-textWidth / 2, 0, textWidth / 2, 0);
        fillStyle.addColorStop(0, '#FF0000');
        fillStyle.addColorStop(0.33, '#00FF00');
        fillStyle.addColorStop(0.66, '#0000FF');
        fillStyle.addColorStop(1, useCustomColor ? customColor : colors[0]);
        break;
      
      case 'watercolor':
        // Soft watercolor effect
        fillStyle = ctx.createRadialGradient(0, 0, 0, 0, 0, Math.max(textWidth, textHeight) / 1.5);
        const waterColors = colors.slice(0, Math.min(5, colors.length));
        waterColors.forEach((color, i) => {
          const alpha = 0.7 - (i * 0.1); // Gradually more transparent
          fillStyle.addColorStop(i / (waterColors.length - 1), hexToRgba(color, alpha));
        });
        break;
      
      case 'paper-texture':
        // Paper texture effect with subtle grain
        const paperCanvas = document.createElement('canvas');
        paperCanvas.width = 100;
        paperCanvas.height = 100;
        const paperCtx = paperCanvas.getContext('2d');
        const paperColor = useCustomColor ? customColor : colors[0];
        paperCtx.fillStyle = paperColor;
        paperCtx.fillRect(0, 0, 100, 100);
        // Add paper fibers and grain
        for (let i = 0; i < 800; i++) {
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          const brightness = Math.random() > 0.5 ? 1 : -1;
          const opacity = Math.random() * 0.15;
          paperCtx.fillStyle = brightness > 0 ? `rgba(255, 255, 255, ${opacity})` : `rgba(0, 0, 0, ${opacity})`;
          if (Math.random() > 0.7) {
            // Fiber lines
            paperCtx.fillRect(x, y, Math.random() * 3 + 1, 0.5);
          } else {
            // Grain dots
            paperCtx.fillRect(x, y, 1, 1);
          }
        }
        fillStyle = ctx.createPattern(paperCanvas, 'repeat');
        break;
      
      case 'long-shadow':
        // Long shadow will be handled specially below
        fillStyle = useCustomColor ? customColor : colors[0];
        break;
      
      case '3d-extrude':
        // 3D extrusion will be handled specially below
        fillStyle = useCustomColor ? customColor : colors[0];
        break;
      
      default:
        fillStyle = colors[0];
    }

    // Special effect handling before shadows
    // 3D Extrude effect
    if (pattern === '3d-extrude') {
      const extrudeDepth = 10;
      const extrudeColor = colors[Math.min(1, colors.length - 1)] || '#00000080';
      ctx.fillStyle = extrudeColor;
      for (let i = extrudeDepth; i > 0; i--) {
        ctx.globalAlpha = opacity * 0.3;
        if (letterSpacing === 0) {
          ctx.fillText(text, x + i, y + i);
        } else {
          let currentX = -textWidth / 2;
          for (let j = 0; j < text.length; j++) {
            const char = text[j];
            const charWidth = ctx.measureText(char).width;
            ctx.fillText(char, currentX + charWidth / 2 + i, y + i);
            currentX += charWidth + letterSpacing;
          }
        }
      }
      ctx.globalAlpha = opacity;
    }
    
    // Long shadow effect
    if (pattern === 'long-shadow') {
      const shadowLength = 50;
      const shadowColor = colors[Math.min(1, colors.length - 1)] || '#00000080';
      for (let i = 1; i <= shadowLength; i++) {
        ctx.globalAlpha = opacity * (1 - i / shadowLength) * 0.5;
        ctx.fillStyle = shadowColor;
        if (letterSpacing === 0) {
          ctx.fillText(text, x + i, y + i);
        } else {
          let currentX = -textWidth / 2;
          for (let j = 0; j < text.length; j++) {
            const char = text[j];
            const charWidth = ctx.measureText(char).width;
            ctx.fillText(char, currentX + charWidth / 2 + i, y + i);
            currentX += charWidth + letterSpacing;
          }
        }
      }
      ctx.globalAlpha = opacity;
    }
    
    // Special rendering for complex effects
    if (pattern === 'ink-bleed') {
      const inkColor = useCustomColor ? customColor : colors[0];
      
      // Use canvas filter property with drop-shadow for authentic ink bleed
      // Multiple passes with increasing blur create organic bleeding effect
      const bleedPasses = [
        { blur: fontSize * 0.6, alpha: 0.25 },
        { blur: fontSize * 0.45, alpha: 0.35 },
        { blur: fontSize * 0.3, alpha: 0.45 },
        { blur: fontSize * 0.15, alpha: 0.6 },
        { blur: 0, alpha: 1 } // Final solid layer
      ];
      
      bleedPasses.forEach(pass => {
        ctx.globalAlpha = opacity * pass.alpha;
        ctx.filter = `drop-shadow(0px 0px ${pass.blur}px ${inkColor})`;
        
        if (letterSpacing === 0) {
          ctx.fillText(text, x, y);
        } else {
          let currentX = -textWidth / 2;
          for (let j = 0; j < text.length; j++) {
            const char = text[j];
            const charWidth = ctx.measureText(char).width;
            ctx.fillText(char, currentX + charWidth / 2, y);
            currentX += charWidth + letterSpacing;
          }
        }
      });
      
      ctx.globalAlpha = opacity;
      ctx.filter = 'none';
    }
    
    if (pattern === 'vintage-print') {
      const vintColor = useCustomColor ? customColor : colors[0];
      
      // Create worn printing effect with multiple passes
      const printPasses = [
        { alpha: 0.15, offset: { x: -0.5, y: -0.5 } },
        { alpha: 0.15, offset: { x: 0.5, y: -0.5 } },
        { alpha: 0.15, offset: { x: -0.5, y: 0.5 } },
        { alpha: 0.2, offset: { x: 0, y: 0 } }
      ];
      
      printPasses.forEach(pass => {
        ctx.globalAlpha = opacity * pass.alpha;
        ctx.fillStyle = vintColor;
        
        if (letterSpacing === 0) {
          ctx.fillText(text, x + pass.offset.x, y + pass.offset.y);
        } else {
          let currentX = -textWidth / 2;
          for (let j = 0; j < text.length; j++) {
            const char = text[j];
            const charWidth = ctx.measureText(char).width;
            ctx.fillText(char, currentX + charWidth / 2 + pass.offset.x, y + pass.offset.y);
            currentX += charWidth + letterSpacing;
          }
        }
      });
      
      ctx.globalAlpha = opacity;
    }
    
    // Neon glow effect
    if (pattern === 'neon-glow') {
      ctx.shadowBlur = 30;
      ctx.shadowColor = useCustomColor ? customColor : colors[0];
    } else if (pattern === 'ink-bleed') {
      // No shadow for ink bleed - effect created by scaling layers
      ctx.shadowBlur = 0;
    } else if (pattern === 'vintage-print') {
      // Clear any shadow for vintage print (already rendered above)
      ctx.shadowBlur = 0;
    } else if (shadowBlur > 0) {
      // Apply normal shadow
      ctx.shadowBlur = shadowBlur;
      ctx.shadowColor = shadowColor;
      ctx.shadowOffsetX = shadowBlur / 4;
      ctx.shadowOffsetY = shadowBlur / 4;
    }

    // Apply stroke/outline
    if (strokeWidth > 0) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = strokeWidth;
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;
      
      if (letterSpacing === 0) {
        ctx.strokeText(text, x, y);
      } else {
        // Render with letter spacing
        let currentX = -textWidth / 2;
        for (let i = 0; i < text.length; i++) {
          const char = text[i];
          const charWidth = ctx.measureText(char).width;
          ctx.strokeText(char, currentX + charWidth / 2, y);
          currentX += charWidth + letterSpacing;
        }
      }
    }

    // Apply fill (skip for vintage-print as it's already rendered)
    if (pattern !== 'vintage-print') {
      ctx.fillStyle = fillStyle;
      
      if (letterSpacing === 0) {
        ctx.fillText(text, x, y);
      } else {
        // Render with letter spacing
        let currentX = -textWidth / 2;
        for (let i = 0; i < text.length; i++) {
          const char = text[i];
          const charWidth = ctx.measureText(char).width;
          ctx.fillText(char, currentX + charWidth / 2, y);
          currentX += charWidth + letterSpacing;
        }
      }
    }

    // Vintage print texture overlay
    if (pattern === 'vintage-print') {
      // Add paper grain and ink splatter texture over the text
      ctx.globalCompositeOperation = 'multiply';
      const vintColor = useCustomColor ? customColor : colors[0];
      
      // Random texture noise
      for (let i = 0; i < 1000; i++) {
        const px = (Math.random() - 0.5) * textWidth * 1.5;
        const py = (Math.random() - 0.5) * textHeight * 1.5;
        const size = Math.random() * 2;
        const darkness = Math.random();
        
        if (darkness > 0.7) { // Add dark spots (ink blobs)
          ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.3})`;
          ctx.fillRect(px, py, size, size);
        } else if (darkness < 0.2) { // Add light spots (worn areas)
          ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.2})`;
          ctx.fillRect(px, py, size * 1.5, size * 1.5);
        }
      }
      
      ctx.globalCompositeOperation = 'source-over'; // Reset
    }

    // Restore context
    ctx.restore();
  }, [text, font, fontSize, fontWeight, selectedPalette, colorIndex, pattern, fontLoaded, 
      letterSpacing, shadowBlur, shadowColor, strokeWidth, strokeColor, rotation, opacity, 
      customColor, useCustomColor, renderKey]);

  // Download as PNG
  const downloadImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'devanagari-text.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>देवनागरी Text to PNG</h1>
          <p>Create beautiful images from Devanagari text with stylish fonts and colors</p>
        </header>

        <div className="main-content">
          <div className="controls-panel">
            <div className="control-group">
              <label>Text</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter Devanagari text..."
                rows={3}
              />
            </div>

            {/* Typography Section */}
            <div className="section-header" onClick={() => toggleSection('typography')}>
              <h3>🎨 Typography</h3>
              <span className="toggle-icon">{expandedSections.typography ? '−' : '+'}</span>
            </div>

            {expandedSections.typography && (
              <>
                <div className="control-group">
                  <label>Font Source</label>
                  <div className="font-source-toggle">
                    <button
                      className={`mode-btn ${fontSource === 'google' ? 'active' : ''}`}
                      onClick={() => setFontSource('google')}
                    >
                      Google Fonts
                    </button>
                    <button
                      className={`mode-btn ${fontSource === 'preinstalled' ? 'active' : ''}`}
                      onClick={() => {
                        setFontSource('preinstalled');
                        if (PREINSTALLED_FONTS.length > 0) {
                          setFont(PREINSTALLED_FONTS[0].name);
                        }
                      }}
                    >
                      Pre-installed
                    </button>
                    <button
                      className={`mode-btn ${fontSource === 'custom' ? 'active' : ''}`}
                      onClick={() => setFontSource('custom')}
                    >
                      Custom Fonts
                    </button>
                  </div>
                </div>

                {fontSource === 'google' ? (
                  <>
                    <div className="control-group">
                      <label>Font Category</label>
                      <select 
                        value={selectedCategory} 
                        onChange={(e) => {
                          setSelectedCategory(e.target.value);
                          setFont(FONT_CATEGORIES[e.target.value][0]);
                        }}
                        className="category-select"
                      >
                        {Object.keys(FONT_CATEGORIES).map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="control-group">
                      <label>Font: {font}</label>
                      <select value={font} onChange={(e) => setFont(e.target.value)}>
                        {FONT_CATEGORIES[selectedCategory].map(f => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : fontSource === 'preinstalled' ? (
                  <>
                    <div className="control-group">
                      <label>Font Category</label>
                      <select 
                        value={preinstalledCategory} 
                        onChange={(e) => {
                          setPreinstalledCategory(e.target.value);
                          // Set first font from selected category
                          const fontsInCategory = e.target.value === 'All Fonts' 
                            ? PREINSTALLED_FONTS 
                            : PREINSTALLED_FONTS.filter(f => f.category === e.target.value);
                          if (fontsInCategory.length > 0) {
                            setFont(fontsInCategory[0].name);
                          }
                        }}
                        className="category-select"
                      >
                        {PREINSTALLED_CATEGORIES.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="control-group">
                      <label>Font: {font}</label>
                      <select value={font} onChange={(e) => setFont(e.target.value)}>
                        {(preinstalledCategory === 'All Fonts' 
                          ? PREINSTALLED_FONTS 
                          : PREINSTALLED_FONTS.filter(f => f.category === preinstalledCategory)
                        ).map(f => (
                          <option key={f.name} value={f.name}>{f.name}</option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="control-group">
                      <label>Upload Custom Font</label>
                      <button 
                        className="upload-btn"
                        onClick={() => fontInputRef.current?.click()}
                      >
                        📁 Choose Font File (.ttf, .otf, .woff)
                      </button>
                      <input
                        ref={fontInputRef}
                        type="file"
                        accept=".ttf,.otf,.woff,.woff2"
                        onChange={handleFontUpload}
                        style={{ display: 'none' }}
                      />
                    </div>

                    {customFonts.length > 0 && (
                      <div className="control-group">
                        <label>Custom Fonts</label>
                        <select value={font} onChange={(e) => setFont(e.target.value)}>
                          {customFonts.map(f => (
                            <option key={f} value={f}>{f}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </>
                )}

                <div className="control-group">
                  <label>Font Size: {fontSize}px</label>
                  <input
                    type="range"
                    min="40"
                    max="300"
                    value={fontSize}
                    onChange={(e) => setFontSize(Number(e.target.value))}
                  />
                </div>

                <div className="control-group">
                  <label>Font Weight</label>
                  <select value={fontWeight} onChange={(e) => setFontWeight(e.target.value)}>
                    <option value="100">Thin (100)</option>
                    <option value="200">Extra Light (200)</option>
                    <option value="300">Light (300)</option>
                    <option value="400">Regular (400)</option>
                    <option value="500">Medium (500)</option>
                    <option value="600">Semi Bold (600)</option>
                    <option value="700">Bold (700)</option>
                    <option value="800">Extra Bold (800)</option>
                    <option value="900">Black (900)</option>
                  </select>
                </div>

                <div className="control-group">
                  <label>Letter Spacing: {letterSpacing}px</label>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={letterSpacing}
                    onChange={(e) => setLetterSpacing(Number(e.target.value))}
                  />
                </div>
              </>
            )}

            {/* Colors Section */}
            <div className="section-header" onClick={() => toggleSection('colors')}>
              <h3>🌈 Colors & Patterns</h3>
              <span className="toggle-icon">{expandedSections.colors ? '−' : '+'}</span>
            </div>

            {expandedSections.colors && (
              <>
                <div className="control-group">
                  <label>Pattern Style</label>
                  {Object.entries(PATTERN_CATEGORIES).map(([category, patterns]) => (
                    <div key={category} className="pattern-category">
                      <div 
                        className="pattern-category-header"
                        onClick={() => togglePatternCategory(category)}
                      >
                        <span className="pattern-category-label">{category} ({patterns.length})</span>
                        <span className="toggle-icon">{expandedPatternCategories[category] ? '−' : '+'}</span>
                      </div>
                      {expandedPatternCategories[category] && (
                        <div className="pattern-grid">
                          {patterns.map(p => (
                            <button
                              key={p}
                              className={`pattern-btn ${pattern === p ? 'active' : ''}`}
                              onClick={() => setPattern(p)}
                              title={p.replace(/-/g, ' ')}
                            >
                              {p.replace(/-/g, ' ')}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="control-group">
                  <label>Color Palette</label>
                  <div className="palette-grid">
                    {COLOR_PALETTES.map((p, idx) => (
                      <div
                        key={idx}
                        className={`palette-item ${selectedPalette === p ? 'active' : ''}`}
                        onClick={() => setSelectedPalette(p)}
                        title={p.name}
                      >
                        <div className="palette-colors">
                          {p.colors.map((color, i) => (
                            <div
                              key={i}
                              className="palette-color"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        <span>{p.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {pattern === 'solid' && (
                  <div className="control-group">
                    <label>Select Color</label>
                    <div className="color-mode-toggle">
                      <button
                        className={`mode-btn ${!useCustomColor ? 'active' : ''}`}
                        onClick={() => setUseCustomColor(false)}
                      >
                        Palette
                      </button>
                      <button
                        className={`mode-btn ${useCustomColor ? 'active' : ''}`}
                        onClick={() => setUseCustomColor(true)}
                      >
                        Custom
                      </button>
                    </div>
                    
                    {!useCustomColor ? (
                      <div className="color-selector">
                        {selectedPalette.colors.map((color, idx) => (
                          <button
                            key={idx}
                            className={`color-btn ${colorIndex === idx ? 'active' : ''}`}
                            style={{ backgroundColor: color }}
                            onClick={() => setColorIndex(idx)}
                            title={color}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="custom-color-picker">
                        <input
                          type="color"
                          value={customColor}
                          onChange={(e) => setCustomColor(e.target.value)}
                        />
                        <input
                          type="text"
                          value={customColor}
                          onChange={(e) => setCustomColor(e.target.value)}
                          placeholder="#FF6B6B"
                          className="color-input"
                        />
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Effects Section */}
            <div className="section-header" onClick={() => toggleSection('effects')}>
              <h3>✨ Effects</h3>
              <span className="toggle-icon">{expandedSections.effects ? '−' : '+'}</span>
            </div>

            {expandedSections.effects && (
              <>
                <div className="control-group">
                  <label>Shadow Blur: {shadowBlur}px</label>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={shadowBlur}
                    onChange={(e) => setShadowBlur(Number(e.target.value))}
                  />
                  {shadowBlur > 0 && (
                    <input
                      type="color"
                      value={shadowColor}
                      onChange={(e) => setShadowColor(e.target.value)}
                      title="Shadow Color"
                    />
                  )}
                </div>

                <div className="control-group">
                  <label>Outline Width: {strokeWidth}px</label>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(Number(e.target.value))}
                  />
                  {strokeWidth > 0 && (
                    <input
                      type="color"
                      value={strokeColor}
                      onChange={(e) => setStrokeColor(e.target.value)}
                      title="Outline Color"
                    />
                  )}
                </div>

                <div className="control-group">
                  <label>Rotation: {rotation}°</label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={rotation}
                    onChange={(e) => setRotation(Number(e.target.value))}
                  />
                </div>

                <div className="control-group">
                  <label>Opacity: {Math.round(opacity * 100)}%</label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                  />
                </div>
              </>
            )}
          </div>

          <div className="preview-panel">
            <div className="preview-container">
              <canvas ref={canvasRef} />
            </div>
            <button className="download-btn" onClick={downloadImage}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
