# Ice Hot's HVAC - Emergency AC Repair Landing Page

High-conversion landing page for Ice Hot's HVAC emergency air conditioning services in Las Vegas, NV.

## 🌟 Features

- ✅ **Bilingual Support** - Full English & Spanish support
- ✅ **Scientific Design** - Based on conversion optimization research
- ✅ **GoHighLevel Integration** - Automated webhook form submissions
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Clean UI** - Modern, professional design with animated backgrounds
- ✅ **High Performance** - Next.js 15 with App Router

## 🚀 Tech Stack

- **Framework**: Next.js 15.1.3 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- GoHighLevel account (for form webhooks)

## 🛠️ Installation

```bash
# Clone the repository
git clone [your-repo-url]

# Install dependencies
npm install

# Create .env.local file
cp env.example.txt .env.local

# Add your GHL webhook URL to .env.local
NEXT_PUBLIC_GHL_WEBHOOK_URL=your-webhook-url-here

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🌐 Environment Variables

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_GHL_WEBHOOK_URL=https://services.leadconnectorhq.com/hooks/YOUR_WEBHOOK_ID
```

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚢 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Import repository in Vercel
3. Add environment variable: `NEXT_PUBLIC_GHL_WEBHOOK_URL`
4. Deploy!

## 📱 GoHighLevel Integration

This landing page integrates with GoHighLevel via webhooks. When a user submits the contact form, data is sent to GHL where three automated workflows handle:

1. **Instant Confirmation** - SMS + Email within seconds
2. **24h Appointment Reminder** - Reduces no-shows
3. **Post-Service Review Request** - Boosts Google reviews

See `/docs` folder for complete GHL setup guides.

## 🗂️ Project Structure

```
├── public/
│   └── images/           # Static images
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/
│   │   ├── decorative/   # Animated backgrounds
│   │   ├── layout/       # Header, Footer
│   │   ├── sections/     # Page sections
│   │   └── ui/           # Reusable UI components
│   ├── context/          # React Context (Language)
│   └── lib/              # Utilities, translations
├── docs/                 # Documentation & research
└── .gemini/             # AI workflow artifacts
```

## 🎨 Design Philosophy

This landing page follows scientific research on high-conversion emergency service pages:

- **Immediate Trust Building** - Professional imagery, trust badges
- **Clear Value Proposition** - 60-minute response time
- **Minimal Distractions** - No navigation menu, focused CTAs
- **Bilingual** - Serves both English and Spanish speakers
- **Mobile-First** - Optimized for on-the-go emergency searches

Research documentation available in `/docs` folder.

## 📞 Contact Information

- **Phone**: (725) 765-3360
- **Service Area**: Las Vegas, NV
- **Services**: Emergency AC Repair, 24/7 Availability

## 📄 License

© 2025 Ice Hot's HVAC. All rights reserved.

## 🤝 Contributing

This is a private client project. For inquiries, contact the development team.

## 📚 Documentation

- [GHL Integration Guide](/.gemini/antigravity/brain/ghl_integration_guide.md)
- [Workflow 1 Setup](/.gemini/antigravity/brain/ghl_quick_start.md)
- [Workflow 2 Setup](/.gemini/antigravity/brain/workflow_2_complete_guide.md)
- [Workflow 3 Setup](/.gemini/antigravity/brain/workflow_3_complete_guide.md)
- [Scientific Research](./docs)

---

Built with ❄️ by Ice Hot's HVAC
