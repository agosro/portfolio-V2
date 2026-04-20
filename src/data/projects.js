import sooniImg from '../assets/images/sooni.png'
import docuassistImg from '../assets/images/docuassist.png'
import maestroImg from '../assets/images/chatbot.png'
import tesisImg from '../assets/images/tesis.png'
import weatherImg from '../assets/images/weather.png'
import pomodoroImg from '../assets/images/pomodoro-kitty.png'

export const projects = [
  {
    id: 1,
    titleKey: 'projectsData.sooni.title',
    descriptionKey: 'projectsData.sooni.description',
    image: sooniImg,
    tags: [
      { label: 'React' },
      { label: 'Node.js' },
      { label: 'Express' },
      { label: 'JWT' },
      { label: 'MongoDB' },
      { label: 'Tailwind' },
      
    ],
    github: 'https://github.com/agosro/ecoomerce-sooni',
    live: 'https://sooni-ecommerce.netlify.app/',
  },
  {
    id: 2,
    titleKey: 'projectsData.docuassist.title',
    descriptionKey: 'projectsData.docuassist.description',
    image: docuassistImg,
    tags: [
      { label: 'AI', variant: 'ai' },
      { label: 'Python' },
      { label: 'FastAPI' },
      { label: 'Cohere' },
      { label: 'RAG', variant: 'ai' },
      { label: 'SQLite'},
      { label: 'ChromaDB'},
      { label: 'LangGraph'},
      { label: 'LLM'},
      { label: 'React' },
      { label: 'Tailwind' },
    ],
    github: 'https://github.com/agosro/docuassist-ai-pi-data-challenge-final',
    live: null,
  },
  {
    id: 3,
    titleKey: 'projectsData.maestro.title',
    descriptionKey: 'projectsData.maestro.description',
    image: maestroImg,
    tags: [
      { label: 'AI', variant: 'ai' },
      { label: 'Python' },
      { label: 'FastAPI' },
      { label: 'RAG', variant: 'ai' },
      { label: 'Cohere' },
      { label: 'ChromaDB'},
      { label: 'ChromaDB'},
      { label: 'LangChain'},
      { label: 'LLM'},
      { label: 'React' },
      { label: 'Tailwind' }
    ],
    github: 'https://github.com/agosro/maestro-de-los-cuentos',
    live: 'https://maestro-de-los-cuentos.netlify.app/',
  },
  {
    id: 4,
    titleKey: 'projectsData.school.title',
    descriptionKey: 'projectsData.school.description',
    image: tesisImg,
    tags: [
      { label: 'React' },
      { label: 'Java' },
      { label: 'Spring Boot' },
      { label: 'MySQL' },
      { label: 'JWT' },
    ],
    github: 'https://github.com/agosro/LuteranoFrontEnd',
    live: null,
  },
  {
    id: 5,
    titleKey: 'projectsData.weather.title',
    descriptionKey: 'projectsData.weather.description',
    image: weatherImg,
    tags: [
      { label: 'JavaScript' },
      { label: 'CSS' },
      { label: 'HTML' },
    ],
    github: 'https://github.com/agosro/weather-app',
    live: 'https://agosro.github.io/weather-app/',
  },
  {
    id: 6,
    titleKey: 'projectsData.pomodoro.title',
    descriptionKey: 'projectsData.pomodoro.description',
    image: pomodoroImg,
    tags: [
      { label: 'JavaScript' },
      { label: 'CSS' },
      { label: 'HTML' },
    ],
    github: 'https://github.com/agosro/pomodoro-kitty',
    live: 'https://agosro.github.io/pomodoro-kitty/',
  },
]