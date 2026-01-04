# AI Newsletter Builder

An AI-powered web application that generates production-ready MJML newsletter templates using multiple AI providers.

## Features

- 🤖 **Multi-provider AI support** (OpenAI, Grok, Gemini)
- 🎛️ **Dynamic model selection in UI** - No need to edit config files!
- 📧 Support for 8 newsletter types (weekly, product update, promotional, etc.)
- 🎨 Brand customization (colors, fonts, spacing, button styles)
- 👀 Live preview with desktop/mobile views
- 📥 Export as MJML or compiled HTML
- ✅ Email-client safe (Gmail, Outlook, Apple Mail)
- 💰 **Free tier support with Gemini**

## Supported AI Providers

### 1. **Google Gemini** (Recommended - Free Tier Available)
- **Model**: `gemini-1.5-flash` (default)
- **Get API Key**: https://aistudio.google.com/app/apikey
- **Free Tier**: Generous free quota for testing
- **Best For**: Cost-effective, fast generation

### 2. **OpenAI**
- **Models**: `gpt-4o`, `gpt-4o-mini`, `gpt-3.5-turbo`
- **Get API Key**: https://platform.openai.com/api-keys
- **Best For**: High-quality output, reliable

### 3. **Grok (X.ai)**
- **Model**: `grok-beta`
- **Get API Key**: https://x.ai/
- **Best For**: Alternative to OpenAI

## Tech Stack

**Frontend:**
- React + TypeScript
- Vite
- shadcn/ui (TailwindCSS)
- Zustand (state management)

**Backend:**
- Node.js + Express
- Multi-provider AI (OpenAI SDK, Google Generative AI)
- MJML compiler
- Zod validation

## Project Structure

```
_aiNewsletter/
├── client/          # React frontend
├── server/          # Express backend
├── shared/          # Shared TypeScript types
├── .env            # Environment variables
└── prd2.md         # Product requirements
```

## Quick Setup

### 1. Get Your Free Gemini API Key (Recommended)

1. Visit https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key

### 2. Configure Environment

Edit `.env` file in the root directory:

```env
# Add your API key(s) - Provider and model are selected in the UI
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here  # Optional
GROK_API_KEY=your_grok_api_key_here      # Optional
```

**Note:** You only need to add the API key for the provider you plan to use. The provider and model are selected directly in the application UI.

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**

```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

2. **Environment variables are configured in `.env`**

### Running the Application

**Terminal 1 - Start the server:**
```bash
cd server
npm run dev
```

**Terminal 2 - Start the client:**
```bash
cd client
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Using the Application

1. Open http://localhost:5173
2. In the **AI Configuration** section:
   - Select your AI provider (Gemini, OpenAI, or Grok)
   - Choose your preferred model
3. Fill in newsletter details:
   - Newsletter type
   - Description/prompt
   - Brand styles (colors, fonts, spacing)
4. Click "Generate Newsletter"
5. Preview in desktop/mobile view
6. Export as MJML or HTML

## Model Options

**OpenAI:**
- `gpt-4o` - Latest GPT-4
- `gpt-4o-mini` - Cheaper GPT-4
- `gpt-3.5-turbo` - Fast and affordable

**Gemini:**
- `gemini-2.5-flash` - Best price-performance, free tier (Recommended)
- `gemini-2.5-pro` - Advanced reasoning model

**Grok:**
- `grok-beta` - Latest Grok model

## Usage

1. **Select newsletter type** (weekly, promotional, etc.)
2. **Describe your newsletter** in the prompt field
3. **Customize brand styles** (colors, button style, spacing)
4. **Click "Generate Newsletter"**
5. **Preview** in desktop or mobile view
6. **Export** as MJML or HTML

## API Endpoints

### `POST /api/generate`
Generate a newsletter template from user input.

**Request:**
```json
{
  "type": "weekly",
  "prompt": "Weekly SaaS newsletter with product updates",
  "brandStyles": {
    "primaryColor": "#0055FF",
    "secondaryColor": "#00AAFF",
    "buttonStyle": "rounded",
    "spacingDensity": "normal"
  }
}
```

**Response:**
```json
{
  "mjml": "<mjml>...</mjml>",
  "html": "<!doctype html>...",
  "errors": []
}
```

### `POST /api/compile`
Compile MJML to HTML.

## Newsletter Types Supported

- Weekly / Monthly Newsletter
- Product Update
- Announcement
- Promotional / Marketing Email
- Content Digest
- Event Invitation
- Transactional Email

## Email Client Compatibility

Generated templates are tested for:
- ✅ Gmail (web, iOS, Android)
- ✅ Outlook (Windows, Mac, web)
- ✅ Apple Mail (macOS, iOS)
- ✅ Yahoo Mail
- ✅ Thunderbird

## Development

**Build for production:**
```bash
# Server
cd server
npm run build
npm start

# Client
cd client
npm run build
npm run preview
```

## License

MIT
