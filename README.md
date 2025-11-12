# Ancestry Search Results Interface

A modern, responsive web interface for displaying ancestry search results, including records, media, collections, and people profiles.

## Features

- **Search Interface**: Comprehensive search bar with filters for name, location, and date
- **Advanced Filters**: Sidebar with multiple filter categories (Record Category, Name variations, Location, Date)
- **Records Display**: Card-based layout showing matching records with metadata
- **Media Gallery**: Grid display of historical photos and documents
- **Collections Tables**: Sortable tables displaying census and other collection data
- **People Profiles**: Detailed cards showing individual profiles with parents and lifestory timelines

## Technology Stack

- **React 18** - Modern UI library
- **Vite** - Fast build tool and development server
- **CSS3** - Custom styling without frameworks

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
ancestry-fs/
├── src/
│   ├── components/
│   │   ├── Header.jsx/css           # Top navigation and search bar
│   │   ├── InfoBanner.jsx/css       # Information banner
│   │   ├── Sidebar.jsx/css          # Filters sidebar
│   │   ├── TabsSection.jsx/css      # Navigation tabs
│   │   ├── RecordsSection.jsx/css   # Records display
│   │   ├── MediaSection.jsx/css     # Media gallery
│   │   ├── CollectionsSection.jsx/css # Collections tables
│   │   └── TopPeopleSection.jsx/css # People profiles
│   ├── App.jsx                      # Main app component
│   ├── App.css                      # App-level styles
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── vite.config.js                   # Vite configuration
└── README.md                        # This file
```

## Component Overview

### Header
- Search bar with multiple fields (name, location, date)
- Active filter chips
- Clear all filters button

### Sidebar
- Birth year slider
- Birth place input
- Multiple expandable filter groups:
  - Record Category
  - First/Middle Name variations
  - Last Name variations
  - Location on Record
  - Date on Record

### Records Section
- Grid of record cards
- Each card shows:
  - Document preview
  - Person details (name, birth, spouse)
  - Match status indicators
  - Collection information
  - View record button

### Media Section
- Grid layout of historical photos
- Hover effects
- Responsive design

### Collections Section
- Sortable tables
- Multiple collection types
- Row hover states
- "See more" buttons

### Top People Section
- Three-column grid
- Person cards with:
  - Avatar
  - Name and description
  - Parents section
  - Lifestory timeline
  - Tree and hint information

## Design Notes

This interface follows the Figma design specifications from "Search RootsTech - Beyond" and includes:

- Clean, modern aesthetics
- Ancestry brand colors (green: #6ba410, blue: #005c7d)
- Intuitive navigation and filtering
- Responsive layout
- Accessible design patterns

## Future Enhancements

- Add real data integration
- Implement filter functionality
- Add pagination for results
- Implement sorting on collection tables
- Add authentication
- Add save to tree functionality
- Implement media lightbox viewer

## License

This project is for demonstration purposes.

