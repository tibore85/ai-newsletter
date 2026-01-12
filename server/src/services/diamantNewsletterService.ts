import type { Recipe } from './rssFeedService.js';

/**
 * Generate a complete MJML newsletter with Diamant Zucker branding
 * using hardcoded header, footer, and styles
 */
export function generateDiamantZuckerNewsletter(
  publicRecipes: Recipe[],
  communityRecipes: Recipe[]
): string {
  return `<mjml>
  <mj-head>
    <mj-title>Diamant Zucker Newsletter - Neue Rezepte</mj-title>
    
    <mj-style>
      @font-face {
        font-family: "handwritten";
        src: url("https://www.diamant-zucker.de/ResourcePackages/diamant/assets/fonts/misses-webfont.woff2")
          format("woff2");
      }

      @font-face {
        font-family: "BrandonGrotesque";
        src: url("https://www.diamant-zucker.de/ResourcePackages/diamant/assets/fonts/brandon_grotesque/5579736/35047f82-b9af-4502-8087-5a4bc612f8cb.woff2")
          format("woff2");
      }

      @font-face {
        font-family: "BrandonGrotesqueBold";
        src: url("https://www.diamant-zucker.de/ResourcePackages/diamant/assets/fonts/brandon_grotesque/5579743/bdbe3c16-f5d8-4a1f-a01f-8f48fa14fc9a.woff2")
          format("woff2");
      }
    </mj-style>
    
    <mj-attributes>
      <mj-all font-family="BrandonGrotesque, Trebuchet MS, Geneva, sans-serif" padding="0" />
      <mj-text font-size="15px" line-height="150%" color="#0F3579" padding="10px 20px" />
      <mj-button background-color="#0F3579" color="#FFFFFF" border-radius="17px" font-weight="bold" font-size="15px" inner-padding="10px 25px" font-family="BrandonGrotesqueBold, Trebuchet MS, Geneva, sans-serif" padding="10px 20px" />
      <mj-section padding="0" />
      <mj-column padding="0" />
    </mj-attributes>
    
    <mj-style>
      h1 {
        font-family: BrandonGrotesqueBold, Trebuchet MS, geneva, sans-serif;
        font-size: 32px;
        line-height: 120%;
        font-weight: normal;
        color: #0F3579;
        margin: 0;
      }
      h2 {
        font-family: BrandonGrotesqueBold, Trebuchet MS, geneva, sans-serif;
        font-size: 20px;
        line-height: 120%;
        font-weight: bold;
        margin: 0 0 10px 0;
      }
      .text-bold {
        font-weight: bold;
      }
      a {
        color: #FFFFFF;
        text-decoration: none;
      }
    </mj-style>
  </mj-head>
  
  <mj-body background-color="#F1F5F7">
    
    <!-- Online Version Link -->
    <mj-section background-color="#F1F5F7">
      <mj-column>
        <mj-text align="center" font-size="14px" padding="10px 20px" color="#0F3579">
          Wird diese Nachricht nicht richtig dargestellt, klicke bitte <a href="https://395496.seu2.cleverreach.com/m/[MAILING_ID]/[HASH]" style="color: #0F3579;"><strong>hier</strong></a>
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Hero Section with Header Image -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-image 
          src="https://files.crsend.com/395000/395496/images/Header_CM/Header_2025_01_30_Community-Mailing_Valentinstag_A_1.jpg" 
          alt="Diamant Zucker Newsletter"
          padding="0"
        />
      </mj-column>
    </mj-section>
    
    <!-- Hero Text Content -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="20px 20px">
          <h1 style="text-align: center;">
            <span style="color: #0f3579; display: block;">Neue Rezeptideen</span>
            <span style="color: #cd0923; display: block;">für dich!</span>
          </h1>
          
          <p style="margin-top: 20px;">
            <br/>Hallo,<br/>
            Wir haben wieder neue, köstliche Rezeptideen für dich zusammengestellt! 
            Lass dich inspirieren und entdecke leckere Kreationen aus unserer Community 
            und unsere neuesten Backrezepte. 🍰
          </p>
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Public Recipes Section -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="30px 20px 20px 20px">
          <h2 style="color: #0F3579; font-size: 26px;">Unsere neuesten Rezepte</h2>
        </mj-text>
      </mj-column>
    </mj-section>
    
${generateRecipeCards(publicRecipes)}
    
    <!-- Community Recipes Section -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="30px 20px 20px 20px">
          <h2 style="color: #cd0923; font-size: 26px;">Community Favoriten</h2>
        </mj-text>
      </mj-column>
    </mj-section>
    
${generateRecipeCards(communityRecipes)}
    
    <!-- Call to Action -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="30px 20px">
          <p>Entdecke noch mehr süße Inspirationen auf unserer Website!</p>
        </mj-text>
        <mj-button href="https://www.diamant-zucker.de/alle-rezepte" padding="10px 20px 30px 20px">
          Alle Rezepte entdecken
        </mj-button>
      </mj-column>
    </mj-section>
    
    <!-- Product Images -->
    <mj-section background-color="#FFFFFF">
      <mj-column width="33.33%">
        <mj-image 
          src="https://files.crsend.com/395000/395496/images/eddytor/m_15920566/c2b7d4b834fa635f95c5bd05df5c5516.png" 
          alt="Product 1"
          padding="10px 5px"
          width="188px"
        />
      </mj-column>
      
      <mj-column width="33.33%">
        <mj-image 
          src="https://files.crsend.com/395000/395496/images/eddytor/m_15920566/f9d7fce19abbe0ab4ec993ce8a11eef8.png" 
          alt="Product 2"
          padding="10px 5px"
          width="188px"
        />
      </mj-column>
      
      <mj-column width="33.33%">
        <mj-image 
          src="https://files.crsend.com/395000/395496/images/eddytor/m_15920566/fd1fd46337e3df00202d6c422e3ab8db.png" 
          alt="Product 3"
          padding="10px 5px"
          width="188px"
        />
      </mj-column>
    </mj-section>
    
    <!-- Social Media Section -->
    <mj-section background-color="#0F3579">
      <mj-column>
        <mj-social 
          font-size="15px" 
          icon-size="42px" 
          mode="horizontal"
          padding="10px 20px"
          align="center"
        >
          <mj-social-element 
            name="facebook" 
            href="https://facebook.com/DiamantZucker"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/facebook.png"
          />
          <mj-social-element 
            name="instagram" 
            href="https://instagram.com/diamant_zucker"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/instagram.png"
          />
          <mj-social-element 
            name="youtube" 
            href="https://youtube.com/DiamantZucker"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/youtube.png"
          />
          <mj-social-element 
            name="pinterest" 
            href="https://pinterest.com/diamantzucker"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/pinterest.png"
          />
        </mj-social>
      </mj-column>
    </mj-section>
    
    <!-- Footer Links -->
    <mj-section background-color="#0F3579">
      <mj-column>
        <mj-text align="center" color="#FFFFFF" font-size="11px" line-height="15px">
          <a href="https://www.diamant-zucker.de/service/kontakt" style="color: #FFFFFF; text-decoration: underline;" target="_blank">Kontakt</a> | 
          <a href="https://www.diamant-zucker.de/global/impressum" style="color: #FFFFFF; text-decoration: underline;" target="_blank">Impressum</a> | 
          <a href="https://www.pfeifer-langen.com/de/datenschutz/" style="color: #FFFFFF; text-decoration: underline;" target="_blank">Datenschutz</a> | 
          <a href="https://flow.cleverreach.com/fl/4dbc5d6d-98ef-415a-849f-61d842a78933/?pid=[USER_ID_SECURE]&mid=[MAILING_ID]&gid=[CTID]" style="color: #FFFFFF; text-decoration: underline;" target="_blank">Newsletter abbestellen</a>
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Spacer -->
    <mj-section background-color="#F1F5F7">
      <mj-column>
        <mj-spacer height="20px" />
      </mj-column>
    </mj-section>
    
  </mj-body>
</mjml>`;
}

/**
 * Generate MJML for recipe cards
 */
function generateRecipeCards(recipes: Recipe[]): string {
  return recipes.map(recipe => `    <!-- Recipe: ${recipe.title} -->
    <mj-section background-color="#FFFFFF">
      <mj-column width="40%">
        <mj-image 
          src="${recipe.imageUrl}" 
          alt="${escapeHtml(recipe.title)}"
          padding="10px 10px"
          border-radius="8px"
          href="${recipe.link}"
        />
      </mj-column>
      
      <mj-column width="60%">
        <mj-text padding="10px 20px">
          <h2 style="color: #0F3579; margin-bottom: 10px;">${escapeHtml(recipe.title)}</h2>
          <p style="margin-bottom: 15px;">${cleanDescription(recipe.description)}</p>
        </mj-text>
        <mj-button href="${recipe.link}" padding="0px 20px 10px 20px">
          Zum Rezept
        </mj-button>
      </mj-column>
    </mj-section>
`).join('\n');
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}

/**
 * Clean HTML from description and limit length
 */
function cleanDescription(description: string): string {
  // Remove HTML tags
  let cleaned = description.replace(/<[^>]*>/g, '');
  
  // Decode HTML entities
  cleaned = cleaned
    .replace(/&auml;/g, 'ä')
    .replace(/&ouml;/g, 'ö')
    .replace(/&uuml;/g, 'ü')
    .replace(/&Auml;/g, 'Ä')
    .replace(/&Ouml;/g, 'Ö')
    .replace(/&Uuml;/g, 'Ü')
    .replace(/&szlig;/g, 'ß')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
  
  // Limit to 150 characters
  if (cleaned.length > 150) {
    cleaned = cleaned.substring(0, 147) + '...';
  }
  
  return escapeHtml(cleaned);
}
