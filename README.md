# Trip2Powder Beta 🎿

A modern, lightweight web-based ski trip planning tool designed to help you organize your ski adventures quickly and effortlessly.

![License](https://img.shields.io/badge/license-MIT-blue)
![Version](https://img.shields.io/badge/version-0.1.0-green)
![Status](https://img.shields.io/badge/status-Beta-orange)

## Table of Contents

- [About](#about)
- [Problem & Solution](#problem--solution)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

## About

Trip2Powder Beta is designed for **students, beginner skiers, and casual travelers** who want to plan ski trips without juggling multiple apps and spreadsheets. It combines trip planning, cost estimation, preparation checklists, and patch notes tracking in one simple, elegant interface.

Whether you're planning a trip to Niseko, Powder Mountain, or your favorite local resort, Trip2Powder makes the process organized and stress-free.

## Problem & Solution

### The Problem
Planning a ski trip is overwhelming:
- Choosing destination and dates
- Estimating total costs (accommodation, lifts, food, equipment)
- Forgetting essential packing items
- Scattered notes across multiple apps
- No clear overview of the trip

### The Solution
Trip2Powder provides:
- **Simple Trip Planner** - Enter destination, dates, and preferences in one form
- **Smart Cost Estimator** - Automatic cost breakdown based on trip details
- **Preparation Checklist** - Pre-built checklist for ski essentials
- **Notes Section** - Personal reminders and trip-specific details
- **Local Storage** - Save your plans in browser (no login required in beta)
- **Patch Notes** - Track improvements and new features over time

## Features

### Current Beta Features (v0.1.0)

#### 1. **Trip Planner Form**
- Destination name
- Trip start and end dates
- Number of ski days
- Budget estimation
- Skill level selection
- Equipment rental needs
- Accommodation type preference

#### 2. **Cost Estimator**
- Hotel cost per night
- Lift pass cost per day
- Equipment rental cost (if needed)
- Meals and food cost per day
- Transportation cost

#### 3. **Results Summary**
- Trip overview with key details
- Detailed cost breakdown
- Estimated total trip cost
- Per-day cost estimate

#### 4. **Preparation Checklist**
- Safety gear (helmet, goggles, gloves)
- Clothing items (jacket, thermals, socks)
- Essentials (ski pass, documents)
- Other items to consider
- Checkbox functionality for tracking

#### 5. **Notes Section**
- Write personal reminders
- Add trip-specific details
- Save notes to browser storage

#### 6. **Local Storage**
- Automatic save of trip data
- Load previous trip plans
- No setup or login required

#### 7. **Patch Notes**
- View history of updates
- See new features and improvements
- Track bug fixes
- Monitor project development

## 🔧 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 14+ |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **Storage** | Browser LocalStorage |
| **Deployment** | Vercel |
| **Package Manager** | npm / yarn |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/Trip2Powder.git
cd Trip2Powder
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open in browser**
```
http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
Trip2Powder/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Home page
│   ├── planner/             # Trip planner routes
│   │   └── page.tsx
│   ├── checklist/           # Checklist routes
│   │   └── page.tsx
│   ├── patch-notes/         # Patch notes routes
│   │   └── page.tsx
│   └── notes/               # Notes routes
│       └── page.tsx
├── components/              # Reusable components
│   ├── TripForm.tsx
│   ├── CostBreakdown.tsx
│   ├── Checklist.tsx
│   ├── NotesSection.tsx
│   └── PatchNotes.tsx
├── lib/                     # Utility functions
│   ├── storage.ts           # LocalStorage helpers
│   ├── calculations.ts      # Cost calculation logic
│   └── types.ts             # TypeScript types
├── styles/                  # Global styles
│   └── globals.css
├── public/                  # Static assets
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
├── package.json
└── README.md
```

## 💡 Usage

### Planning a Trip

1. Open Trip2Powder and click **"Start Planning"**
2. Fill in trip details:
   - Where you want to go
   - When you're going
   - How many days you'll ski
   - Your budget
   - Your skill level
3. View the **cost estimate** and **summary**
4. Check the **preparation checklist**
5. Add **personal notes** if needed
6. Your trip is automatically saved to your browser

### Returning to Your Trip

- Your data is stored locally in your browser
- Simply return to Trip2Powder to see your saved trips
- No login required in beta version

### Following Updates

- Visit the **Patch Notes** section to see what's new
- Track features being added and improvements being made

## 🗺️ Roadmap

### Phase 1: Beta (Current)
- ✅ Basic trip planner form
- ✅ Cost estimator
- ✅ Preparation checklist
- ✅ Notes section
- ✅ Local storage
- ✅ Patch notes tracking

### Phase 2: Enhanced Beta
- 📱 Improved mobile responsiveness
- 🏔️ Resort presets (Niseko, Furano, Hakuba, etc.)
- 🎨 Dark mode support
- 📊 Trip comparison feature
- 💾 Export as PDF

### Phase 3: Advanced Features
- ☁️ Cloud save with user accounts
- 🌤️ Weather integration
- 📍 Maps integration
- 🔗 Shareable trip links
- 🤝 Collaborative trip planning
- 💳 Cost splitting calculator

### Phase 4: Platform Expansion
- 📱 Native mobile apps (iOS/Android)
- 🏨 Hotel booking integration
- ✈️ Flight search integration
- 💳 Payment processing

## 🤝 Contributing

We welcome contributions! Trip2Powder is open-source and community-driven.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Write clear, descriptive commit messages
- Follow the existing code style
- Test your changes locally before submitting a PR
- Update documentation as needed
- Ensure TypeScript types are properly defined

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## 🔐 Private Components

While Trip2Powder is open-source, certain aspects remain private:

- Database configurations (when implemented)
- API keys and credentials
- Proprietary algorithms (if developed)
- User analytics configuration

These are handled through environment variables and `.env.local` (not committed).

## 📝 Patch Notes

### v0.1.0 – Beta Launch
- Added trip planner form with core inputs
- Added cost estimate calculator
- Added preparation checklist
- Added notes section
- Implemented browser local storage
- Created patch notes page
- Initial UI/UX design with Tailwind CSS

**Released:** 2026-04-08

## License

Trip2Powder is licensed under the **MIT License**. See [LICENSE](./LICENSE) file for details.

This means you're free to:
- ✅ Use, copy, and modify the project
- ✅ Distribute the project
- ✅ Use it commercially

Just include the license and copyright notice.

## Support

- 📧 Issues & Feature Requests: [GitHub Issues](https://github.com/ryuthin94/Trip2Powder/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/ryuthin94/Trip2Powder/discussions)

## Author

**Trip2Powder Project Team**

---

**Happy skiing! 🎿** If you find Trip2Powder helpful, consider giving it a ⭐ on GitHub!

