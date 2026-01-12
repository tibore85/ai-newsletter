import { parseString } from 'xml2js';

export interface Recipe {
  title: string;
  description: string;
  link: string;
  imageUrl: string;
  pubDate: string;
}

/**
 * Fetch and parse RSS feed from a URL
 */
async function fetchRSSFeed(url: string): Promise<Recipe[]> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch RSS feed from ${url}: ${response.statusText}`);
    }
    
    const xmlText = await response.text();
    
    return new Promise((resolve, reject) => {
      parseString(xmlText, (err, result) => {
        if (err) {
          reject(err);
          return;
        }
        
        try {
          const items = result.rss.channel[0].item || [];
          const recipes: Recipe[] = items.map((item: any) => ({
            title: item.title?.[0] || '',
            description: item.description?.[0] || '',
            link: item.link?.[0] || '',
            imageUrl: item.enclosure?.[0]?.$.url || '',
            pubDate: item.pubDate?.[0] || '',
          }));
          
          resolve(recipes);
        } catch (parseError) {
          reject(parseError);
        }
      });
    });
  } catch (error) {
    console.error(`Error fetching RSS feed from ${url}:`, error);
    throw error;
  }
}

/**
 * Get latest recipes from both Diamant Zucker RSS feeds
 * Returns 2 recipes from public feed and 2 from community feed
 */
export async function getLatestRecipes(): Promise<{
  publicRecipes: Recipe[];
  communityRecipes: Recipe[];
}> {
  const [publicRecipes, communityRecipes] = await Promise.all([
    fetchRSSFeed('https://www.diamant-zucker.de/feeds/rss-feed'),
    fetchRSSFeed('https://www.diamant-zucker.de/community-rss-feed'),
  ]);
  
  return {
    publicRecipes: publicRecipes.slice(0, 2),
    communityRecipes: communityRecipes.slice(0, 2),
  };
}
