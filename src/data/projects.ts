import MealRecommendationImage from '../assets/projects/meal-recommendation.png';
import JobMarketImage from '../assets/projects/job-market-analyser.png';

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
    title: 'UK Job Market Analyser',
    description:
      'A Python data analysis project that collects software developer job listings and analyses technology demand, salaries, and locations.',
    tech: ['Python', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/Almir-Hysenaj/job-market-analyser',
    image: JobMarketImage,
  },
];
