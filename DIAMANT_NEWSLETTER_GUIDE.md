# Diamant Zucker Newsletter Generator

## Overview

The application now includes a hardcoded, RSS-based newsletter generator specifically for Diamant Zucker. This makes newsletter generation much simpler - no AI configuration needed, just click one button!

## Features

### 🎨 Hardcoded Template
- **Header Image**: Uses the official Diamant Zucker header image
- **Footer Section**: Complete footer with social media links and legal links
- **Fonts**: Official Diamant Zucker fonts (BrandonGrotesque, BrandonGrotesqueBold, handwritten)
- **Colors**: Brand colors (#0F3579 for primary, #cd0923 for accent, #F1F5F7 for background)
- **Product Images**: Three product images in the footer section

### 📰 RSS Feed Integration
The newsletter automatically fetches recipes from two RSS feeds:
1. **Public Recipes**: `https://www.diamant-zucker.de/feeds/rss-feed`
2. **Community Recipes**: `https://www.diamant-zucker.de/community-rss-feed`

**For each feed, it displays the 2 latest recipes** (total 4 recipes per newsletter).

## How to Use

### Option 1: Using the Web UI
1. Open the application in your browser
2. Look for the blue highlighted section at the top: **"Quick Generate: Diamant Zucker Newsletter"**
3. Click the **"✨ Generate Diamant Newsletter Now"** button
4. Wait a few seconds while the system:
   - Fetches latest recipes from both RSS feeds
   - Generates the MJML newsletter
   - Compiles it to HTML
5. Preview the newsletter in the preview panel
6. Export as MJML or HTML using the export options

### Option 2: Using the API
Send a POST request to the endpoint:

```bash
POST http://localhost:3000/api/generate-diamant
Content-Type: application/json
```

No body required! The endpoint will:
- Fetch the latest 2 recipes from each RSS feed
- Generate a complete newsletter with hardcoded branding
- Return MJML, HTML, and recipe data

**Response:**
```json
{
  "mjml": "<mjml>...</mjml>",
  "html": "<!doctype html>...",
  "errors": [],
  "recipes": {
    "public": [
      {
        "title": "Recipe Title",
        "description": "Recipe description...",
        "link": "https://...",
        "imageUrl": "https://...",
        "pubDate": "..."
      }
    ],
    "community": [...]
  }
}
```

## Newsletter Structure

1. **Online Version Link** - Link to view online
2. **Hero Header Image** - Diamant Zucker branded header
3. **Welcome Text** - Hardcoded greeting message
4. **Public Recipes Section** (2 recipes)
   - Recipe image
   - Recipe title
   - Recipe description (cleaned and truncated)
   - "Zum Rezept" button linking to the recipe
5. **Community Recipes Section** (2 recipes)
   - Same structure as public recipes
6. **Call to Action** - Button to view all recipes
7. **Product Images** - Three product images
8. **Social Media** - Facebook, Instagram, YouTube, Pinterest links
9. **Footer Links** - Contact, Impressum, Datenschutz, Unsubscribe

## Technical Details

### New Files Created
- `server/src/services/rssFeedService.ts` - RSS feed fetching and parsing
- `server/src/services/diamantNewsletterService.ts` - MJML template generation
- `server/src/types/mjml.d.ts` - TypeScript definitions for MJML

### Modified Files
- `server/src/routes/templates.ts` - Added `/api/generate-diamant` endpoint
- `server/tsconfig.json` - Removed rootDir constraint
- `client/src/services/api.ts` - Added `generateDiamantNewsletter()` function
- `client/src/components/ConfigForm/index.tsx` - Added quick generate button

### Dependencies
- `xml2js` - For parsing RSS feeds
- `@types/xml2js` - TypeScript definitions

## Maintenance

### Updating the Header Image
Edit line 81 in `server/src/services/diamantNewsletterService.ts`:
```typescript
src="YOUR_NEW_HEADER_URL"
```

### Updating Footer Links
Edit lines 170-175 in `server/src/services/diamantNewsletterService.ts`

### Changing Number of Recipes
Edit line 51 in `server/src/services/rssFeedService.ts`:
```typescript
publicRecipes: publicRecipes.slice(0, 2),  // Change 2 to desired number
communityRecipes: communityRecipes.slice(0, 2),  // Change 2 to desired number
```

### Customizing Colors
All colors are defined at the top of the MJML template in `server/src/services/diamantNewsletterService.ts`:
- Primary: `#0F3579`
- Accent: `#cd0923`
- Background: `#F1F5F7`

## Testing

The newsletter has been built and compiled successfully. To test:

1. Start the server: `cd server && npm start`
2. Start the client: `cd client && npm run dev`
3. Click the "Generate Diamant Newsletter Now" button
4. Preview the result

Alternatively, test the API directly:
```bash
curl -X POST http://localhost:3000/api/generate-diamant
```

## Benefits

✅ **No AI required** - Instant generation without API keys or AI configuration
✅ **Always up-to-date** - Automatically fetches latest recipes from live RSS feeds
✅ **Consistent branding** - Hardcoded styles ensure brand consistency
✅ **Fast** - No AI processing time, just RSS fetching + MJML compilation
✅ **Reliable** - No AI hallucinations or inconsistent outputs
