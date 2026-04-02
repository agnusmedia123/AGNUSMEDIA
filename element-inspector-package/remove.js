const { execSync } = require('child_process');

console.log('🗑️ Removing React Element Inspector from current project...\n');

try {
  // Unlink the package
  console.log('🔗 Unlinking react-element-inspector...');
  execSync('npm unlink react-element-inspector', { stdio: 'inherit' });
  
  console.log('\n✅ Removal complete!');
  console.log('\n📋 Remember to:');
  console.log('1. Remove the import statement from your components');
  console.log('2. Remove <ElementInspector /> from your JSX');
  
} catch (error) {
  console.error('❌ Removal failed:', error.message);
  process.exit(1);
}