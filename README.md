# 🔥 TubeRoast

> **Your YouTube history, analyzed by AI and roasted mercilessly.**

🌐 **Live Website**: [https://yt-roast.vercel.app](https://yt-roast.vercel.app)

TubeRoast connects with your YouTube account, inspects your viewing habits, and uses Google Gemini to generate ruthless roasts, a "Brain Rot Score", and analysis of your red flags.

---

## ✨ Features

- **Google OAuth Integration**: Connect securely with YouTube via NextAuth.
- **AI-Powered Roasts**: Ruthless roasts and breakdowns powered by Google Gemini (`@google/genai`).
- **Fun Metrics**: Brain Rot Score, Red Flags, Emotional Damage assessment, and custom roast cards.
- **Cyberpunk / Neon UI**: Built with Next.js 15, Tailwind CSS, Framer Motion, and Lucide icons.

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/iammsp-star/yt-roast.git
cd yt-roast
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy `.env.local.example` to `.env.local` and configure your credentials:
```bash
cp .env.local.example .env.local
```

Fill in:
- `NEXTAUTH_URL` (e.g. `http://localhost:3000`)
- `NEXTAUTH_SECRET` (generate using `openssl rand -base64 32`)
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` (from Google Cloud Console with YouTube Data API enabled)
- `GEMINI_API_KEY` (from Google AI Studio)

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 19)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **AI**: [Google Gemini SDK](https://ai.google.dev/) (`@google/genai`)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📜 License

MIT License.
