#!/usr/bin/env node

/**
 * Production Build Script
 * Builds the React frontend for production
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('\n╔════════════════════════════════════════════════════╗');
console.log('║  🚀 FOREX PROTIPS - PRODUCTION BUILD               ║');
console.log('╚════════════════════════════════════════════════════╝\n');

try {
  // Change to frontend directory
  const frontendDir = path.join(__dirname, 'frontend');
  process.chdir(frontendDir);

  console.log('📦 Building production bundle...\n');
  
  // Run build
  execSync('npm run build', { stdio: 'inherit' });

  // Check dist folder
  const distDir = path.join(frontendDir, 'dist');
  if (fs.existsSync(distDir)) {
    const files = fs.statSync(distDir);
    console.log('\n✅ Production build successful!\n');
    console.log('📁 Output directory: frontend/dist/\n');
    
    // List files
    console.log('📊 Build artifacts:');
    const items = fs.readdirSync(distDir);
    items.forEach(item => {
      const fullPath = path.join(distDir, item);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        console.log(`   📁 ${item}/`);
      } else {
        const size = (stat.size / 1024).toFixed(2);
        console.log(`   📄 ${item} (${size} KB)`);
      }
    });

    console.log('\n🚀 Ready to deploy!\n');
    console.log('Deployment options:');
    console.log('  1. GitHub Pages: See GITHUB_PAGES_DEPLOYMENT.md');
    console.log('  2. Vercel: vercel deploy');
    console.log('  3. Netlify: netlify deploy --prod --dir dist\n');
  } else {
    console.error('❌ Build failed: dist directory not created');
    process.exit(1);
  }
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}
