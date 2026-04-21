WeatherApp
A modern, responsive weather application built with React and Tailwind CSS. This app provides real-time weather data and a 5-day forecast, featuring a sleek "Glassmorphism" UI and dynamic background transitions that adapt to current weather conditions.

Features
Real-time Weather: Instant updates on temperature, humidity, and wind speed.

5-Day Forecast: Detailed daily forecast display to help you plan your week.

Dynamic Backgrounds: The application automatically switches between high-quality background videos (Rain, Sun, Clouds, Snow) to match the current weather status of the searched city.

Responsive Design: A mobile-first layout that looks great on smartphones, tablets, and desktops.

Glassmorphism UI: Modern aesthetic using backdrop-blur effects and clean typography.

Error Management: Built-in validation to handle incorrect city names gracefully.

Tech Stack
Frontend: React.js (Vite)

Styling: Tailwind CSS

API: WeatherAPI (Forecast endpoint)

Environment Variables: Secure API key management via .env

How to Use
Locate the search bar at the top of the page.

Type the name of the city you want to check (e.g., "Paris", "Miami", "Tokyo").

Press Enter or click the Search button.

The interface will instantly update the background video, current temperature, and the 5-day forecast list.

Installation and Setup
Clone the repository:
git clone <your-repository-url>

Install dependencies:
npm install

Configure Environment Variables:

Create a .env file in the root directory.

Add your API key: VITE_API_KEY=your_api_key_here

Run the application:
npm run dev

Upcoming Updates
Geolocation Support: A "Use My Location" feature to detect weather based on your current GPS coordinates.

Unit Switching: Toggle between Fahrenheit and Celsius.

Hourly Forecast: Detailed weather breakdown for the next 24 hours.

Developed by Jerry INNOCENT
Frontend Developer
