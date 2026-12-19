<<<<<<< HEAD
# Crypto App - Cryptocurrency Price Tracker
Live Demo:https://negar-younesi.github.io/crypto-app/?utm_source=chatgpt.com </br></br>
A modern cryptocurrency price tracking application built with React and Vite.

## Features

- **Real-time Prices**: Track cryptocurrency prices in multiple currencies (USD, EUR, JPY)
- **Search Functionality**: Search for specific cryptocurrencies with clickable results
- **Interactive Charts**: View 7-day price charts with market cap and volume data
- **Pagination**: Navigate through cryptocurrency listings
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Currency Conversion**: Support for multiple fiat currencies

## Technologies Used

- **React 19**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **Recharts**: Chart library for data visualization
- **CoinGecko API**: Real-time cryptocurrency data
- **CSS Modules**: Scoped styling for components

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd crypto-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Layout.jsx
│   ├── module/
│   │   ├── Chart.jsx
│   │   ├── Pagination.jsx
│   │   ├── Search.jsx
│   │   ├── TableCoin.jsx
│   │   └── TableRow.jsx
│   └── template/
│       └── HomePage.jsx
├── services/
│   └── cryptoApi.js
├── helpers/
│   └── convertData.js
├── assets/
│   ├── chart-up.svg
│   └── chart-down.svg
├── global.css
├── main.jsx
└── App.jsx
```

## Features in Detail

### Search & Filter
- Real-time search for cryptocurrencies
- Currency conversion (USD, EUR, JPY)
- Debounced search to reduce API calls
- Clickable search results

### Data Display
- Sortable table with market data
- Price change indicators
- 24-hour trading volume
- Market capitalization
- Hover effects and transitions

### Interactive Charts
- 7-day price history
- Market cap visualization
- Trading volume charts
- Responsive chart design

### Pagination
- Navigate through large datasets
- Dynamic page numbers
- Smooth transitions
- Mobile-optimized controls

### Responsive Design
- **Desktop (>768px)**: Full-featured design with all elements
- **Tablet (768px-480px)**: Medium-sized design with optimized fonts
- **Mobile (<480px)**: Compact design with horizontal scroll for tables

## Styling

The project uses CSS Modules for component-scoped styling:

- **Global Styles**: Base styles and responsive design
- **Component Modules**: Local styles for each component
- **Media Queries**: Responsive breakpoints for all screen sizes

## API Configuration

The app uses the CoinGecko API for cryptocurrency data. The API key is included in the project for demonstration purposes. For production use, consider:

1. Using environment variables for API keys
2. Implementing rate limiting
3. Adding caching mechanisms

## Troubleshooting

### Common Issues

1. **API Rate Limit**: If you encounter 429 errors, wait a few minutes
2. **CORS Issues**: Ensure the development server is running correctly
3. **Build Errors**: Make sure all dependencies are installed with `npm install`

### Solutions

- Clear cache: `npm cache clean --force`
- Delete node_modules and reinstall
- Use compatible Node.js versions

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Performance Optimizations

- **Debounced Search**: Reduces API calls during typing
- **Lazy Loading**: Charts load only when clicked
- **Responsive Images**: Optimized image sizes for different devices
- **CSS Transitions**: Hardware-accelerated animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is licensed under the MIT License.

## Acknowledgments

- [CoinGecko](https://www.coingecko.com/) for cryptocurrency data API
- [Recharts](https://recharts.org/) for charting library
- [Vite](https://vitejs.dev/) for build tool

---

**Developer: negar younesi**  
**Version: 1.0.0**  
**Last Updated: February 2026**
=======
# crypto-app
A modern cryptocurrency price tracking application built with React 19 and Vite. Features real-time price data, interactive charts, search functionality, and fully responsive design for all devices.
>>>>>>> 5548a531253a6449e988c9bf066745f022cb1cb7
