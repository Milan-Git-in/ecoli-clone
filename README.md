# E-Coli Waste Management Website Clone

A React-based clone of the E-Coli Waste Management website (https://ecoliwaste.com) with modern UI/UX and form functionality.

## Features

- **Responsive Design**: Mobile-first approach with responsive layouts
- **Interactive Navigation**: Dropdown menus and smooth scrolling
- **Hero Slider**: Auto-rotating banner with call-to-action buttons
- **Services Section**: Information about waste management services
- **Impact Statistics**: Daily impact metrics display
- **Events Gallery**: Latest company events
- **Client Showcase**: Client logos grid
- **Contact Forms**: Modal forms for contact and pickup requests
- **API Integration**: Forms send data to hosted backend API

## Form Features

### Contact Form

- Name, Email, Phone, Subject, Message fields
- Form validation and error handling
- Success/error status messages
- Data sent to: `http://127.0.0.1:8000/api/contact`

### E-Waste Pickup Form

- Name, Email, Mobile Number fields
- Type selection (Household/Corporate)
- Organization Name (for Corporate)
- Location and E-Waste Type selection
- Remarks field
- Data sent to: `http://127.0.0.1:8000/api/pickup`

## Technologies Used

- **React 18**: Frontend framework
- **CSS3**: Styling with modern features
- **JavaScript ES6+**: Modern JavaScript features
- **Fetch API**: HTTP requests to backend
- **Responsive Design**: Mobile-first approach

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd ecoli-clone
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation with dropdown
│   ├── Header.css
│   ├── Hero.js            # Hero slider section
│   ├── Hero.css
│   ├── Services.js        # Services and facts
│   ├── Services.css
│   ├── Impact.js          # Impact statistics
│   ├── Impact.css
│   ├── Events.js          # Events gallery
│   ├── Events.css
│   ├── Clients.js         # Client logos
│   ├── Clients.css
│   ├── Footer.js          # Footer with contact info
│   ├── Footer.css
│   ├── ContactForm.js     # Contact form modal
│   ├── ContactForm.css
│   ├── PickupForm.js      # Pickup form modal
│   └── PickupForm.css
├── App.js                 # Main app component
├── App.css                # Global styles
├── index.js               # Entry point
└── index.css              # Base styles
```

## API Endpoints

The website integrates with a hosted backend API:

- **Contact Form**: `POST http://127.0.0.1:8000/api/contact`
- **Pickup Form**: `POST http://127.0.0.1:8000/api/pickup`

Both endpoints expect JSON data and return success/error responses.

## Styling

- **Color Scheme**: Orange (#ffa500) primary, dark backgrounds
- **Typography**: System fonts with good readability
- **Animations**: Smooth transitions and hover effects
- **Layout**: CSS Grid and Flexbox for responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

To build for production:

```bash
npm run build
```

The build folder contains the optimized production build.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is a clone for educational purposes. Original website belongs to E-Coli Waste Management Pvt. Ltd.

## Contact

For questions or issues, please open an issue in the repository.
