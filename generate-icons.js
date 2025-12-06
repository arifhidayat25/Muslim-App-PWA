// Script untuk generate missing PWA icons
// Install sharp: npm install sharp --save-dev

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sourceIcon = path.join(__dirname, 'public', 'icons', 'icon-512x512.png');
const outputDir = path.join(__dirname, 'public', 'icons');

const sizes = [16, 32, 72, 96, 128, 144, 152, 180, 384];

async function generateIcons() {
  console.log('🎨 Generating PWA icons...\n');

  // Check if source icon exists
  if (!fs.existsSync(sourceIcon)) {
    console.error('❌ Source icon not found:', sourceIcon);
    return;
  }

  for (const size of sizes) {
    const outputPath = path.join(outputDir, `icon-${size}x${size}.png`);
    
    try {
      await sharp(sourceIcon)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png()
        .toFile(outputPath);
      
      console.log(`✅ Generated: icon-${size}x${size}.png`);
    } catch (error) {
      console.error(`❌ Failed to generate icon-${size}x${size}.png:`, error.message);
    }
  }

  console.log('\n🎉 Icon generation complete!');
  console.log('\n📝 Next steps:');
  console.log('1. Refresh your browser (Ctrl+F5)');
  console.log('2. Check DevTools > Application > Manifest');
  console.log('3. All icons should now load successfully');
}

generateIcons().catch(console.error);
