# Dr. João Alfredo - Dental Clinic Website

A modern, premium, and fully functional portfolio website for Dr. João Alfredo Gonçalves Junior, a Dental Surgeon specializing in Orthodontics, Invisalign, and Endodontics.

## 🌟 Features

- **Modern & Professional UI**: Clean aesthetic with a medical-professional color palette (Teal, Light Blue, White).
- **Responsive Design**: Fully responsive layout that looks great on mobile, tablet, and desktop.
- **Interactive Animations**:
  - Scroll-triggered reveal animations.
  - Animated number counters for statistics.
  - Smooth scrolling navigation.
- **Multilingual Support**: Built-in toggle for Portuguese (PT) and English (EN) content.
- **Dynamic Components**:
  - **Hero Section**: Professional introduction with call-to-actions.
  - **Services**: Grid layout highlighting various dental treatments.
  - **Gallery**: Image grid with "Load More" functionality, lazy loading, and lightbox view.
  - **Testimonials**: Grid layout for patient reviews.
  - **FAQ**: Accordion-style frequently asked questions.
  - **Booking**: Interactive form that redirects to WhatsApp with pre-filled details.
- **WhatsApp Integration**: Floating action button and form integration for direct communication.

## 🛠️ Tech Stack

- **React 19**: Used for UI components and state management.
- **TypeScript**: Ensures type safety across the application.
- **Tailwind CSS**: Utility-first CSS framework for styling (loaded via CDN).
- **Lucide React**: Modern and clean icon set.
- **ES Modules**: Uses native browser ES module support via `importmap`.

## 📂 Project Structure

```
├── components/          # Reusable UI components
│   ├── About.tsx        # Doctor's bio and stats
│   ├── AnimatedCounter.tsx # Number counting animation
│   ├── Booking.tsx      # Appointment form
│   ├── Button.tsx       # Styled button component
│   ├── FAQ.tsx          # Frequently Asked Questions
│   ├── FloatingWhatsApp.tsx # Fixed WhatsApp button
│   ├── Footer.tsx       # Site footer
│   ├── Gallery.tsx      # Image gallery
│   ├── Header.tsx       # Navigation bar
│   ├── Hero.tsx         # Landing section
│   ├── RevealOnScroll.tsx # Scroll animation wrapper
│   ├── Services.tsx     # Treatment list
│   └── Testimonials.tsx # Patient reviews
├── contexts/
│   └── LanguageContext.tsx # Global state for language (PT/EN)
├── App.tsx              # Main application layout
├── constants.tsx        # Text content and data
├── index.html           # Entry HTML file
├── index.tsx            # React entry point
├── metadata.json        # Project metadata
└── types.ts             # TypeScript definitions
```

## 🚀 How to Run

This project uses ES Modules and Import Maps directly in the browser. You can run it using any static file server.

1.  **Clone or Download** the repository.
2.  **Start a local server** in the root directory.
    *   Using Python: `python3 -m http.server`
    *   Using Node: `npx http-server .`
    *   Using VS Code: Right-click `index.html` and select "Open with Live Server".
3.  **Open your browser** and navigate to the localhost URL provided.

## 📝 Customization

- **Content**: Edit `constants.tsx` to update text, images, and contact details.
- **Styles**: Colors and fonts can be adjusted in the `tailwind.config` script within `index.html`.

## 📄 License

This project is created for educational and portfolio purposes.
