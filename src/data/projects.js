import sooniImg from '../assets/images/sooni.png'
import docuassistImg from '../assets/images/docuassist.png'
import maestroImg from '../assets/images/chatbot.png'
import mangoImg from '../assets/images/tracker-mango.png'
import tesisImg from '../assets/images/tesis.png'
import weatherImg from '../assets/images/weather.png'
import pomodoroImg from '../assets/images/pomodoro-kitty.png'

export const projects = [
  {
    id: 'mango',
    category: 'ia',
    color: 'peri',
    file: '01 · tracker-calorias',
    badgeKey: 'projects.assistant',
    image: mangoImg,
    tags: ['Python', 'FastAPI', 'Gemini', 'React', 'TypeScript'],
    github: 'https://github.com/agosro/tracker-calorias-mango',
    live: 'https://tracker-calorias-mango-demo.vercel.app/',
  },
  {
    id: 'sooni',
    category: 'web',
    color: 'lime',
    file: '02 · sooni-skincare',
    badge: 'E-commerce',
    image: sooniImg,
    tags: ['React', 'Node.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/agosro/ecoomerce-sooni',
    live: 'https://sooni-ecommerce.netlify.app/',
  },
  {
    id: 'docuassist',
    category: 'ia',
    color: 'peri',
    file: '03 · docuassist.ai',
    badge: 'RAG',
    image: docuassistImg,
    tags: ['Python', 'FastAPI', 'LangGraph', 'Cohere', 'ChromaDB'],
    github: 'https://github.com/agosro/docuassist-ai-pi-data-challenge-final',
    live: null,
  },
  {
    id: 'maestro',
    category: 'ia',
    color: 'lime',
    file: '04 · maestro-cuentos',
    badgeKey: 'projects.chatbot',
    image: maestroImg,
    tags: ['Python', 'LangChain', 'Cohere', 'ChromaDB'],
    github: 'https://github.com/agosro/maestro-de-los-cuentos',
    live: 'https://maestro-de-los-cuentos.netlify.app/',
  },
  {
    id: 'school',
    category: 'web',
    color: 'teal',
    file: '05 · sistema-escolar',
    badgeKey: 'projects.thesis',
    image: tesisImg,
    tags: ['React', 'Java', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/agosro/LuteranoFrontEnd',
    live: null,
  },
  {
    id: 'weather',
    category: 'web',
    color: 'peri',
    file: '06 · weather-app',
    badge: 'APIs',
    image: weatherImg,
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/agosro/weather-app',
    live: 'https://agosro.github.io/weather-app/',
  },
  {
    id: 'pomodoro',
    category: 'web',
    color: 'teal',
    file: '07 · pomodoro-kitty',
    badgeKey: 'projects.productivity',
    image: pomodoroImg,
    tags: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/agosro/pomodoro-kitty',
    live: 'https://agosro.github.io/pomodoro-kitty/',
  },
]
