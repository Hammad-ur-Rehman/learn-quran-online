# Online Quran Academy Website

A modern, responsive website for an online Quran academy built with Next.js and Tailwind CSS.

## Features

- 🏠 **Home Page** - Beautiful hero section with features and call-to-action
- 📚 **Courses Page** - Display of all available Quran courses
- 💰 **Pricing Page** - Pricing plans with special offers
- 📞 **Contact Page** - Contact form and information
- 💬 **WhatsApp Button** - Floating WhatsApp button for quick communication
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Modern UI** - Clean and professional design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Configuration

### WhatsApp Button

To configure the WhatsApp button with your number, edit `components/WhatsAppButton.tsx`:

```typescript
const whatsappNumber = "1234567890"; // Replace with your WhatsApp number (country code + number)
```

Format: Use country code + number without the + sign (e.g., "1234567890" for +1 234 567 8900)

## Pages

- `/` - Home page
- `/courses` - Courses listing
- `/pricing` - Pricing plans
- `/contact` - Contact form

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- App Router

## Customization

You can customize:
- Colors in `tailwind.config.ts`
- Content in each page file
- Contact information in the Contact page
- Course details in the Courses page
- Pricing plans in the Pricing page

