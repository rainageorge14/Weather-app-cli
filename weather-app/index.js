#!/usr/bin/env node

// Entry point for the Node.js CLI application
console.log("Welcome to the Weather CLI App!");

// Get the city name from command-line arguments
const city = process.argv[2];

if (!city) {
  console.error('Please provide a city name. Usage: node index.js <city>');
  process.exit(1);
}

// Simulated weather data
function fetchWeather(city) {
  console.log(`\nSimulated Weather Data for ${city}:`);
  console.log(`Temperature: 25°C`);
  console.log(`Condition: Clear sky`);
}

// Fetch weather data for the provided city
fetchWeather(city);