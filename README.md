# AspiraAI

AspiraAI is a futuristic AI mentor web app that helps CS students discover a best-fit tech specialization.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Enable the AI model with Groq

Create a `.env.local` file in the project root:

```env
AI_PROVIDER=groq
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

Restart the dev server after adding the key:

```powershell
npm run dev
```

The app uses the deterministic scoring engine first, then calls `/api/analyze` to generate a personalized AI mentor report from the user's selected answers.

If no API key is configured, AspiraAI still works with a local fallback mentor report.

## Optional OpenRouter fallback

You can use OpenRouter by changing `.env.local`:

```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=openai/gpt-oss-20b:free
OPENROUTER_SITE_URL=http://localhost:3000
OPENROUTER_APP_NAME=AspiraAI
```

## Optional Gemini fallback

You can use Gemini by changing `.env.local`:

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.5-flash
```

## Optional OpenAI fallback

You can still use OpenAI by changing `.env.local`:

```env
AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-5-mini
```
