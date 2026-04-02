const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('📥 Installing React Element Inspector in current project...\n');

try {
  // Check if package.json exists
  if (!fs.existsSync('package.json')) {
    throw new Error('No package.json found. Please run this from your project root.');
  }
  
  // Link the package
  console.log('🔗 Linking react-element-inspector...');
  execSync('npm link react-element-inspector', { stdio: 'inherit' });
  
  console.log('\n✅ Installation complete!');
  console.log('\n📋 Next steps:');
  console.log('1. Import in your component:');
  console.log('   import { ElementInspector } from "react-element-inspector"');
  console.log('2. Add to your JSX:');
  console.log('   <ElementInspector />');
  console.log('\n🔄 To update the inspector:');
  console.log('1. Go to element-inspector-package directory');
  console.log('2. Run: npm run build');
  console.log('3. Changes will be available here');
  console.log('\n🗑️ To remove:');
  console.log('1. Run: npm unlink react-element-inspector');
  console.log('2. Remove the import and component usage');
  
} catch (error) {
  console.error('❌ Installation failed:', error.message);
  process.exit(1);
}