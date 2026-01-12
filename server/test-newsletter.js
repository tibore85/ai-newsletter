import { getLatestRecipes } from './src/services/rssFeedService.js';
import { generateDiamantZuckerNewsletter } from './src/services/diamantNewsletterService.js';
import { compileMJML } from './src/services/mjmlService.js';
import { writeFile } from 'fs/promises';

async function test() {
  try {
    console.log('🧪 Testing RSS-based newsletter generation...\n');
    
    // Fetch recipes
    console.log('📡 Fetching recipes from RSS feeds...');
    const { publicRecipes, communityRecipes } = await getLatestRecipes();
    
    console.log(`\n✓ Fetched ${publicRecipes.length} public recipes:`);
    publicRecipes.forEach((recipe, i) => {
      console.log(`  ${i + 1}. ${recipe.title}`);
    });
    
    console.log(`\n✓ Fetched ${communityRecipes.length} community recipes:`);
    communityRecipes.forEach((recipe, i) => {
      console.log(`  ${i + 1}. ${recipe.title}`);
    });
    
    // Generate newsletter
    console.log('\n📧 Generating newsletter MJML...');
    const mjml = generateDiamantZuckerNewsletter(publicRecipes, communityRecipes);
    
    // Compile to HTML
    console.log('🔨 Compiling MJML to HTML...');
    const compiled = compileMJML(mjml);
    
    if (compiled.errors.length > 0) {
      console.warn('\n⚠️  Compilation warnings:', compiled.errors);
    }
    
    // Save files
    console.log('\n💾 Saving files...');
    await writeFile('test-output.mjml', mjml);
    await writeFile('test-output.html', compiled.html);
    
    console.log('\n✅ Success! Files saved:');
    console.log('  - test-output.mjml');
    console.log('  - test-output.html');
    
  } catch (error) {
    console.error('\n❌ Error:', error);
    process.exit(1);
  }
}

test();
