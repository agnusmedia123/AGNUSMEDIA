const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up React Element Inspector package...\n');

try {
  // Install dependencies
  console.log('📦 Installing dependencies...');
  execSync('npm install', { stdio: 'inherit' });
  
  // Build the package
  console.log('🔨 Building package...');
  execSync('npm run build', { stdio: 'inherit' });
  
  // Create global link
  console.log('🔗 Creating global link...');
  execSync('npm link', { stdio: 'inherit' });
  
  console.log('\n✅ Package setup complete!');
  console.log('\n📋 Usage in your projects:');
  console.log('1. Navigate to your project directory');
  console.log('2. Run: npm link react-element-inspector');
  console.log('3. Import: import { ElementInspector } from "react-element-inspector"');
  console.log('4. Use: <ElementInspector />');
  console.log('\n🔄 To update the package:');
  console.log('1. Make changes to src/ files');
  console.log('2. Run: npm run build');
  console.log('3. Changes will be available in linked projects');
  console.log('\n🗑️ To remove from a project:');
  console.log('1. Run: npm unlink react-element-inspector');
  console.log('2. Remove the import and component usage');
  
} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}