import WordleImage from '../assets/projects/wordle.png';
import WeatherAppImage from '../assets/projects/weather-app.png';
import MealRecommendationImage from '../assets/projects/meal-recommendation.png';

export const projects = [
  {
    title: 'Meal Recommendation System',
    description:
      'A personalised meal recommendation system that recommends meals based on dietary preferences, nutritional goals, and budget.',
    tech: [
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'Pandas',
      'NumPy',
      'PostgreSQL',
      'Docker',
      'AWS',
    ],
    github: 'https://github.com/Almir-Hysenaj/meal-planner',
    demo: 'https://meal-planner-tan-six.vercel.app',
    image: MealRecommendationImage,
  },
  {
    title: 'Wordle Clone',
    description:
      'A recreation of the popular Wordle game with a responsive interface and API integration.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'API'],
    github: 'https://github.com/Almir-Hysenaj/Wordle',
    demo: 'https://almir-hysenaj.github.io/Wordle/',
    image: WordleImage,
  },
  {
    title: 'Weather App',
    description:
      'A responsive weather application that displays current weather information for locations using an external API.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'API'],
    github: 'https://github.com/Almir-Hysenaj/Weather-App',
    demo: 'https://almir-hysenaj.github.io/Weather-App/',
    image: WeatherAppImage,
  },
];
