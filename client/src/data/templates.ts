import type { TemplateDefinition } from '../../../shared/types';

export const TEMPLATES: TemplateDefinition[] = [
  {
    id: 'recipes',
    name: 'Recipe Newsletter',
    description: 'Perfect for food blogs, cooking communities, and culinary brands. Features hero sections, recipe cards with images, and promotional content areas.',
    category: 'Content & Community',
    wireframePreview: `
      <svg viewBox="0 0 600 1200" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
        <!-- Header Image -->
        <rect x="0" y="0" width="600" height="200" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>
        <text x="300" y="100" font-family="Arial" font-size="16" fill="#6b7280" text-anchor="middle">Hero Image</text>
        
        <!-- Hero Title -->
        <rect x="40" y="220" width="520" height="80" fill="#f3f4f6" stroke="#9ca3af" stroke-width="2"/>
        <text x="300" y="265" font-family="Arial" font-size="14" fill="#6b7280" text-anchor="middle" font-weight="bold">Main Headline</text>
        
        <!-- Hero Text -->
        <rect x="40" y="320" width="520" height="60" fill="#f9fafb" stroke="#d1d5db" stroke-width="1"/>
        <line x1="60" y1="340" x2="540" y2="340" stroke="#d1d5db" stroke-width="1"/>
        <line x1="60" y1="355" x2="540" y2="355" stroke="#d1d5db" stroke-width="1"/>
        
        <!-- CTA Button -->
        <rect x="230" y="400" width="140" height="40" fill="#3b82f6" stroke="#2563eb" stroke-width="2" rx="20"/>
        <text x="300" y="425" font-family="Arial" font-size="12" fill="#ffffff" text-anchor="middle">Call to Action</text>
        
        <!-- Featured Recipe Card (2 columns) -->
        <rect x="40" y="460" width="520" height="180" fill="#dcfce7" stroke="#86efac" stroke-width="2"/>
        <rect x="50" y="470" width="240" height="160" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1"/>
        <text x="170" y="555" font-family="Arial" font-size="12" fill="#6b7280" text-anchor="middle">Recipe Image</text>
        
        <text x="420" y="500" font-family="Arial" font-size="12" fill="#166534" text-anchor="middle" font-weight="bold">Featured Recipe</text>
        <line x1="310" y1="515" x2="530" y2="515" stroke="#86efac" stroke-width="1"/>
        <line x1="310" y1="530" x2="530" y2="530" stroke="#86efac" stroke-width="1"/>
        <rect x="310" y="545" width="100" height="30" fill="#ffffff" stroke="#16a34a" stroke-width="2" rx="15"/>
        <text x="360" y="565" font-family="Arial" font-size="10" fill="#16a34a" text-anchor="middle">View Recipe</text>
        
        <!-- Recipe Card 1 (2 columns) -->
        <rect x="40" y="660" width="520" height="140" fill="#ffffff" stroke="#d1d5db" stroke-width="2"/>
        <text x="170" y="700" font-family="Arial" font-size="11" fill="#1f2937" text-anchor="middle" font-weight="bold">Recipe Title</text>
        <line x1="60" y1="710" x2="280" y2="710" stroke="#e5e7eb" stroke-width="1"/>
        <line x1="60" y1="720" x2="280" y2="720" stroke="#e5e7eb" stroke-width="1"/>
        <rect x="320" y="670" width="230" height="120" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1"/>
        <text x="435" y="735" font-family="Arial" font-size="11" fill="#6b7280" text-anchor="middle">Image</text>
        
        <!-- Recipe Card 2 (2 columns, reversed) -->
        <rect x="40" y="820" width="520" height="140" fill="#ffffff" stroke="#d1d5db" stroke-width="2"/>
        <rect x="50" y="830" width="230" height="120" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1"/>
        <text x="165" y="895" font-family="Arial" font-size="11" fill="#6b7280" text-anchor="middle">Image</text>
        <text x="430" y="860" font-family="Arial" font-size="11" fill="#1f2937" text-anchor="middle" font-weight="bold">Recipe Title</text>
        <line x1="320" y1="870" x2="540" y2="870" stroke="#e5e7eb" stroke-width="1"/>
        <line x1="320" y1="880" x2="540" y2="880" stroke="#e5e7eb" stroke-width="1"/>
        
        <!-- Announcement Section -->
        <rect x="40" y="980" width="520" height="80" fill="#fef3c7" stroke="#fbbf24" stroke-width="2"/>
        <text x="300" y="1010" font-family="Arial" font-size="12" fill="#92400e" text-anchor="middle" font-weight="bold">Announcement</text>
        <line x1="80" y1="1025" x2="520" y2="1025" stroke="#fbbf24" stroke-width="1"/>
        
        <!-- Footer -->
        <rect x="0" y="1080" width="600" height="120" fill="#1e3a8a" stroke="#1e40af" stroke-width="2"/>
        <circle cx="250" cy="1120" r="15" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
        <circle cx="300" cy="1120" r="15" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
        <circle cx="350" cy="1120" r="15" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
        <text x="300" y="1165" font-family="Arial" font-size="10" fill="#93c5fd" text-anchor="middle">Footer Links</text>
      </svg>
    `,
    baseMjml: `<mjml>
  <mj-head>
    <mj-title>{{newsletter_title}}</mj-title>
    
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
      <mj-text font-size="15px" line-height="150%" color="{{text_color}}" padding="10px 20px" />
      <mj-button background-color="{{primary_color}}" color="#FFFFFF" border-radius="17px" font-weight="bold" font-size="15px" inner-padding="10px 25px" font-family="BrandonGrotesqueBold, Trebuchet MS, Geneva, sans-serif" padding="10px 20px" />
      <mj-section padding="0" />
      <mj-column padding="0" />
    </mj-attributes>
    
    <mj-style>
      h1 {
        font-family: BrandonGrotesqueBold, Trebuchet MS, geneva, sans-serif;
        font-size: 32px;
        line-height: 120%;
        font-weight: normal;
        color: {{primary_color}};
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
  
  <mj-body background-color="{{background_color}}">
    
    <!-- Online Version Link -->
    <mj-section background-color="{{background_color}}">
      <mj-column>
        <mj-text align="center" font-size="14px" padding="10px 20px" color="{{text_color}}">
          {{online_version_text}}
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Hero Section with Header Image -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-image 
          src="{{hero_image_url}}" 
          alt="{{hero_image_alt}}"
          padding="0"
          href="{{hero_image_link}}"
        />
      </mj-column>
    </mj-section>
    
    <!-- Hero Text Content -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="20px 20px">
          <h1 style="text-align: center;">{{main_headline}}</h1>
          
          <p style="margin-top: 20px;">{{greeting_text}}</p>
          
          <p>{{hero_text}}</p>
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- CTA Button -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-button href="{{cta_url}}">
          {{cta_text}}
        </mj-button>
      </mj-column>
    </mj-section>
    
    <!-- Divider -->
    <mj-section background-color="#FFFFFF" padding="20px">
      <mj-column>
        <mj-divider border-color="#FFFFFF" border-width="1px" width="85%" />
      </mj-column>
    </mj-section>
    
    <!-- Featured Recipe Card - Green Background with 2 Columns -->
    <mj-section background-color="{{featured_bg_color}}">
      <mj-column width="50%">
        <mj-image 
          src="{{featured_recipe_image}}" 
          alt="{{featured_recipe_title}}"
          padding="10px 20px"
        />
      </mj-column>
      
      <mj-column width="50%">
        <mj-text color="#FFFFFF" padding="10px 20px">
          <strong>{{featured_recipe_title}}</strong>
        </mj-text>
        
        <mj-text color="#FFFFFF" padding="10px 20px" font-size="15px">
          {{featured_recipe_description}}
        </mj-text>
        
        <mj-button 
          background-color="#FFFFFF" 
          color="{{featured_bg_color}}" 
          href="{{featured_recipe_url}}"
          align="left"
          inner-padding="7px 15px"
          border-radius="15px"
        >
          {{featured_recipe_cta}}
        </mj-button>
      </mj-column>
    </mj-section>
    
    <!-- Recipe Card - Red Background with Image Left -->
    <mj-section background-color="{{secondary_accent_color}}">
      <mj-column width="50%">
        <mj-image 
          src="{{recipe_2_image}}" 
          alt="{{recipe_2_title}}"
          padding="20px"
          width="260px"
          href="{{recipe_2_url}}"
        />
      </mj-column>
      
      <mj-column width="50%">
        <mj-text color="#FFFFFF" padding="10px 20px">
          <h2 style="color: #ffffff; font-size: 15px;">
            <strong>{{recipe_2_title}}</strong>
          </h2>
        </mj-text>
        
        <mj-text color="#FFFFFF" padding="5px 20px 10px" font-size="15px">
          {{recipe_2_description}}
        </mj-text>
        
        <mj-button 
          background-color="#FFFFFF" 
          color="{{secondary_accent_color}}" 
          href="{{recipe_2_url}}"
          align="left"
          inner-padding="7px 15px"
          border-radius="15px"
        >
          {{recipe_2_cta}}
        </mj-button>
      </mj-column>
    </mj-section>
    
    <!-- Divider -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-divider border-color="#FFFFFF" border-width="1px" width="85%" />
      </mj-column>
    </mj-section>
    
    <!-- Recipe Card 1 - Text Left, Image Right -->
    <mj-section background-color="#FFFFFF">
      <mj-column width="50%">
        <mj-text padding="10px 20px" text-transform="uppercase" font-weight="bold">
          <strong>{{recipe_3_title}}</strong>
        </mj-text>
        
        <mj-text padding="5px 20px 10px">
          {{recipe_3_description}}
        </mj-text>
        
        <mj-button 
          href="{{recipe_3_url}}"
          align="left"
          inner-padding="7px 15px"
          border-radius="15px"
        >
          {{recipe_3_cta}}
        </mj-button>
      </mj-column>
      
      <mj-column width="50%">
        <mj-image 
          src="{{recipe_3_image}}" 
          alt="{{recipe_3_title}}"
          padding="20px"
          width="260px"
          href="{{recipe_3_url}}"
        />
      </mj-column>
    </mj-section>
    
    <!-- Recipe Card 2 - Image Left, Text Right -->
    <mj-section background-color="#FFFFFF">
      <mj-column width="50%">
        <mj-image 
          src="{{recipe_4_image}}" 
          alt="{{recipe_4_title}}"
          padding="20px"
          width="260px"
          href="{{recipe_4_url}}"
        />
      </mj-column>
      
      <mj-column width="50%">
        <mj-text padding="10px 20px" text-transform="uppercase" font-weight="bold">
          <strong>{{recipe_4_title}}</strong>
        </mj-text>
        
        <mj-text padding="5px 20px 10px">
          {{recipe_4_description}}
        </mj-text>
        
        <mj-button 
          href="{{recipe_4_url}}"
          align="left"
          inner-padding="7px 15px"
          border-radius="15px"
        >
          {{recipe_4_cta}}
        </mj-button>
      </mj-column>
    </mj-section>
    
    <!-- Announcement Section -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="10px 20px">
          <h1 style="text-align: center;">{{announcement_title}}</h1>
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Announcement Text -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-text align="center" padding="10px 20px">
          {{announcement_text}}
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Divider -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-divider border-color="#FFFFFF" border-width="1px" width="85%" />
      </mj-column>
    </mj-section>
    
    <!-- CTA Button - Community -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-button href="{{secondary_cta_url}}">
          {{secondary_cta_text}}
        </mj-button>
      </mj-column>
    </mj-section>
    
    <!-- Divider -->
    <mj-section background-color="#FFFFFF">
      <mj-column>
        <mj-divider border-color="#FFFFFF" border-width="1px" width="85%" />
      </mj-column>
    </mj-section>
    
    <!-- Three Product Images -->
    <mj-section background-color="#FFFFFF">
      <mj-column width="33.33%">
        <mj-image 
          src="{{product_1_image}}" 
          alt="{{product_1_alt}}"
          padding="10px 5px"
          width="188px"
        />
      </mj-column>
      
      <mj-column width="33.33%">
        <mj-image 
          src="{{product_2_image}}" 
          alt="{{product_2_alt}}"
          padding="10px 5px"
          width="188px"
        />
      </mj-column>
      
      <mj-column width="33.33%">
        <mj-image 
          src="{{product_3_image}}" 
          alt="{{product_3_alt}}"
          padding="10px 5px"
          width="188px"
        />
      </mj-column>
    </mj-section>
    
    <!-- Social Media Section -->
    <mj-section background-color="{{primary_color}}">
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
            href="{{facebook_url}}"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/facebook.png"
          />
          <mj-social-element 
            name="instagram" 
            href="{{instagram_url}}"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/instagram.png"
          />
          <mj-social-element 
            name="youtube" 
            href="{{youtube_url}}"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/youtube.png"
          />
          <mj-social-element 
            name="pinterest" 
            href="{{pinterest_url}}"
            src="https://cloud-files.crsend.com/img/social/frameless/gray/pinterest.png"
          />
        </mj-social>
      </mj-column>
    </mj-section>
    
    <!-- Footer Links -->
    <mj-section background-color="{{primary_color}}">
      <mj-column>
        <mj-text align="center" color="#FFFFFF" font-size="11px" line-height="15px">
          {{footer_links}}
        </mj-text>
      </mj-column>
    </mj-section>
    
    <!-- Spacer -->
    <mj-section background-color="{{background_color}}">
      <mj-column>
        <mj-spacer height="20px" />
      </mj-column>
    </mj-section>
    
  </mj-body>
</mjml>`,
    customizableFields: [
      // Brand & Colors
      { id: 'newsletter_title', label: 'Newsletter Title', type: 'text', defaultValue: 'Recipe Newsletter' },
      { id: 'primary_color', label: 'Primary Brand Color', type: 'color', defaultValue: '#0F3579' },
      { id: 'featured_bg_color', label: 'Featured Card Background', type: 'color', defaultValue: '#77B828' },
      { id: 'secondary_accent_color', label: 'Secondary Accent Color', type: 'color', defaultValue: '#CD0923' },
      { id: 'text_color', label: 'Text Color', type: 'color', defaultValue: '#0F3579' },
      { id: 'background_color', label: 'Page Background Color', type: 'color', defaultValue: '#F1F5F7' },
      
      // Header Content
      { id: 'online_version_text', label: 'Online Version Text', type: 'text', defaultValue: 'View this email in your browser' },
      { id: 'hero_image_url', label: 'Hero Header Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'hero_image_alt', label: 'Hero Image Alt Text', type: 'text', defaultValue: 'Newsletter Header' },
      { id: 'hero_image_link', label: 'Hero Image Click URL (optional)', type: 'url', placeholder: 'https://...' },
      
      // Hero Section
      { id: 'main_headline', label: 'Main Headline', type: 'textarea', placeholder: 'Your catchy headline...' },
      { id: 'greeting_text', label: 'Greeting Text', type: 'textarea', placeholder: 'Hello {FNAME},...' },
      { id: 'hero_text', label: 'Hero Description', type: 'textarea', placeholder: 'Your main message...' },
      { id: 'cta_text', label: 'Primary CTA Button Text', type: 'text', defaultValue: 'Learn More' },
      { id: 'cta_url', label: 'Primary CTA Button URL', type: 'url', placeholder: 'https://...' },
      
      // Featured Recipe (Green Background)
      { id: 'featured_recipe_title', label: 'Featured Recipe Title', type: 'text', placeholder: 'Special Recipe Title' },
      { id: 'featured_recipe_description', label: 'Featured Recipe Description', type: 'textarea', placeholder: 'Detailed description...' },
      { id: 'featured_recipe_image', label: 'Featured Recipe Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'featured_recipe_url', label: 'Featured Recipe URL', type: 'url', placeholder: 'https://...' },
      { id: 'featured_recipe_cta', label: 'Featured Recipe Button Text', type: 'text', defaultValue: 'Try It!' },
      
      // Recipe 2 (Red Background)
      { id: 'recipe_2_title', label: 'Recipe 2 Title', type: 'text', placeholder: 'Second Recipe' },
      { id: 'recipe_2_description', label: 'Recipe 2 Description', type: 'textarea', placeholder: 'Description...' },
      { id: 'recipe_2_image', label: 'Recipe 2 Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'recipe_2_url', label: 'Recipe 2 URL', type: 'url', placeholder: 'https://...' },
      { id: 'recipe_2_cta', label: 'Recipe 2 Button Text', type: 'text', defaultValue: 'View Recipe' },
      
      // Recipe 3 (White Background - Text Left)
      { id: 'recipe_3_title', label: 'Recipe 3 Title', type: 'text', placeholder: 'Third Recipe' },
      { id: 'recipe_3_description', label: 'Recipe 3 Description', type: 'textarea', placeholder: 'Description...' },
      { id: 'recipe_3_image', label: 'Recipe 3 Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'recipe_3_url', label: 'Recipe 3 URL', type: 'url', placeholder: 'https://...' },
      { id: 'recipe_3_cta', label: 'Recipe 3 Button Text', type: 'text', defaultValue: 'View Recipe' },
      
      // Recipe 4 (White Background - Image Left)
      { id: 'recipe_4_title', label: 'Recipe 4 Title', type: 'text', placeholder: 'Fourth Recipe' },
      { id: 'recipe_4_description', label: 'Recipe 4 Description', type: 'textarea', placeholder: 'Description...' },
      { id: 'recipe_4_image', label: 'Recipe 4 Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'recipe_4_url', label: 'Recipe 4 URL', type: 'url', placeholder: 'https://...' },
      { id: 'recipe_4_cta', label: 'Recipe 4 Button Text', type: 'text', defaultValue: 'View Recipe' },
      
      // Announcement Section
      { id: 'announcement_title', label: 'Announcement Title', type: 'text', placeholder: 'Don\'t Miss Out!' },
      { id: 'announcement_text', label: 'Announcement Text', type: 'textarea', placeholder: 'Exciting news coming soon...' },
      { id: 'secondary_cta_text', label: 'Secondary CTA Button Text', type: 'text', defaultValue: 'Visit Community' },
      { id: 'secondary_cta_url', label: 'Secondary CTA Button URL', type: 'url', placeholder: 'https://...' },
      
      // Product Images
      { id: 'product_1_image', label: 'Product 1 Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'product_1_alt', label: 'Product 1 Alt Text', type: 'text', defaultValue: 'Product 1' },
      { id: 'product_2_image', label: 'Product 2 Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'product_2_alt', label: 'Product 2 Alt Text', type: 'text', defaultValue: 'Product 2' },
      { id: 'product_3_image', label: 'Product 3 Image URL', type: 'url', placeholder: 'https://...' },
      { id: 'product_3_alt', label: 'Product 3 Alt Text', type: 'text', defaultValue: 'Product 3' },
      
      // Social Media Links
      { id: 'facebook_url', label: 'Facebook URL', type: 'url', placeholder: 'https://facebook.com/...' },
      { id: 'instagram_url', label: 'Instagram URL', type: 'url', placeholder: 'https://instagram.com/...' },
      { id: 'youtube_url', label: 'YouTube URL', type: 'url', placeholder: 'https://youtube.com/...' },
      { id: 'pinterest_url', label: 'Pinterest URL', type: 'url', placeholder: 'https://pinterest.com/...' },
      
      // Footer
      { id: 'footer_links', label: 'Footer Links HTML', type: 'textarea', defaultValue: '<a href="#" style="color: #FFFFFF; text-decoration: underline;">Contact</a> | <a href="#" style="color: #FFFFFF; text-decoration: underline;">Unsubscribe</a>' },
    ],
  },
];
