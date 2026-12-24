// Contenido público del portafolio. El diseño vive en components/site.
export const contact = {
  email: "djangobenichi@gmail.com",
  github: "https://github.com/IngBenichi",
  linkedin: "https://www.linkedin.com/in/benichidev",
  cv: "/CV%20Camilo%20Benitez%20Valdes.pdf",
};

export const nav = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#trayectoria", label: "Trayectoria" },
  { href: "#certificados", label: "Certificados" },
  { href: "#contacto", label: "Contacto" },
];

export const about = {
  lead: "Soy un Ingeniero de Software Backend con una profunda pasión por la tecnología y la resolución de problemas complejos. Desde mis primeros pasos en la ingeniería de sistemas, he encontrado en el desarrollo backend el espacio ideal para combinar lógica, creatividad y eficiencia.",
  paragraphs: [
    "Mi experiencia abarca diseño de APIs robustas, arquitecturas de microservicios y la implementación de soluciones escalables en la nube. Disfruto optimizando el rendimiento de sistemas, asegurando la calidad del código y aplicando buenas prácticas de ingeniería para crear productos confiables y mantenibles.",
    "Me motiva el aprendizaje continuo y la colaboración. He participado en proyectos open-source, hackathons y equipos multidisciplinarios, donde he fortalecido habilidades técnicas y de comunicación. Mi enfoque está en aportar valor real, adaptándome rápidamente a nuevas tecnologías y retos.",
    "Actualmente, busco contribuir en proyectos que requieran soluciones backend innovadoras y donde pueda seguir creciendo profesionalmente. Si buscas a alguien comprometido, curioso y orientado a resultados, ¡conversemos!",
  ],
};

export const skillsIntro =
  "Dominio de tecnologías backend modernas, frameworks robustos, bases de datos relacionales y no relacionales, así como herramientas DevOps y metodologías ágiles. Mi enfoque está en la calidad, escalabilidad y seguridad del software.";

type Skill = { name: string; icon: string; level: "Básico" | "Intermedio" | "Avanzado"; years: string };
const s = (name: string, icon: string, level: Skill["level"], years: string): Skill => ({ name, icon: `/${icon}.svg`, level, years });

export const skillGroups: { id: string; label: string; note?: string; skills: Skill[] }[] = [
  { id: "lenguajes", label: "Lenguajes", skills: [
    s("Python", "python-svgrepo-com", "Avanzado", "5+ años"),
    s("JavaScript", "javascript-svgrepo-com", "Intermedio", "3+ años"),
    s("PHP", "php-svgrepo-com", "Intermedio", "2+ años"),
  ] },
  { id: "frameworks", label: "Frameworks", skills: [
    s("Node.js", "node-js-svgrepo-com", "Avanzado", "4+ años"),
    s("Express", "express-svgrepo-com", "Avanzado", "4+ años"),
    s("Django", "django-icon-svgrepo-com", "Avanzado", "3+ años"),
    s("Flask", "flask-svgrepo-com", "Intermedio", "2+ años"),
    s("FastAPI", "fastapi-svgrepo-com", "Intermedio", "2+ años"),
    s("Laravel", "laravel-svgrepo-com", "Intermedio", "2+ años"),
  ] },
  { id: "datos", label: "Bases de datos", skills: [
    s("PostgreSQL", "postgresql-svgrepo-com", "Avanzado", "3+ años"),
    s("MySQL", "mysql-svgrepo-com", "Intermedio", "2+ años"),
    s("SQLite", "sqlite-svgrepo-com", "Intermedio", "2+ años"),
  ] },
  { id: "devops", label: "DevOps", note: "Experiencia en integración y despliegue continuo, automatización de pipelines, monitoreo y gestión de infraestructura en la nube.", skills: [
    s("Docker", "docker-svgrepo-com", "Avanzado", "3+ años"),
    s("Azure DevOps", "azure-devops-svgrepo-com", "Intermedio", "2+ años"),
    s("AWS", "aws-svgrepo-com", "Básico", "1 año"),
    s("Git", "git-svgrepo-com", "Avanzado", "5+ años"),
  ] },
];

const web = ["React", "Next.js", "TypeScript", "Tailwind CSS"];

export const projects = [
  { title: "Benichi's Blog", role: "Desarrollador Backend Líder", building: "library" as const, image: "/blog.png", size: [1473, 920] as const,
    description: "Desarrollé una plataforma de blog personal enfocada en rendimiento y SEO, utilizando renderizado del lado del servidor y generación de sitios estáticos.",
    tech: ["Django", "PostgreSQL", "Google Cloud", "Docker"],
    features: ["Arquitectura de trabajadores escalable horizontalmente", "Planificación de trabajos por prioridad", "Panel de monitoreo en tiempo real", "Mecanismos de recuperación ante fallos"],
    github: "https://github.com/IngBenichi/Blog-Benichi", demo: "https://my-blog-app-django.onrender.com/" },
  { title: "YTMediaConverter", role: "Ingeniero Backend", building: "cinema" as const, image: "/yt.JPG", size: [1203, 984] as const,
    description: "Aplicación para descargar y convertir videos de YouTube en MP3 o MP4, con interfaz gráfica intuitiva y barra de progreso en tiempo real.",
    tech: ["Python"], features: ["Seguimiento de pedidos en tiempo real"],
    github: "https://github.com/IngBenichi/YTMediaConverter", demo: undefined },
  { title: "Crypto Dashboard", role: "Desarrollador Frontend", building: "bank" as const, image: "/crypto.png", size: [1522, 600] as const,
    description: "Dashboard interactivo para visualizar datos de criptomonedas en tiempo real con gráficos y estadísticas detalladas.",
    tech: web, features: ["Visualización de datos en tiempo real", "Gráficos interactivos de precios", "Dashboard responsivo y moderno", "Integración con APIs de criptomonedas"],
    github: "https://github.com/IngBenichi/crypto-dashboard", demo: "https://v0-crypto-dashboard-mu-tawny.vercel.app/" },
  { title: "Auction Product Page", role: "Desarrollador Frontend", building: "auction" as const, image: "/auction.png", size: [1827, 805] as const,
    description: "Página de producto de subasta con diseño moderno y funcionalidades interactivas para una experiencia de usuario optimizada.",
    tech: web, features: ["Interfaz moderna y responsive", "Componentes reutilizables", "Diseño optimizado para conversión", "Experiencia de usuario fluida"],
    github: "https://github.com/IngBenichi/auction-product-page", demo: "https://v0-auction-product-page.vercel.app/" },
  { title: "Benichi Dev Studio", role: "Desarrollador Frontend", building: "studio" as const, image: "/benichi-dev.png", size: [1879, 794] as const,
    description: "Landing page profesional para estudio de desarrollo, con diseño moderno y secciones informativas sobre servicios y proyectos.",
    tech: web, features: ["Diseño profesional y atractivo", "Secciones de servicios y portafolio", "Optimizado para SEO", "Animaciones y transiciones suaves"],
    github: "https://github.com/IngBenichi/benichi-dev-studio-landing-page", demo: "https://v0-benichi-dev-studio-landing-page.vercel.app/" },
  { title: "Battle Zone Landing", role: "Desarrollador Frontend", building: "arena" as const, image: "/battle.png", size: [1878, 686] as const,
    description: "Landing page temática para zona de batalla, con diseño impactante y elementos visuales dinámicos.",
    tech: web, features: ["Diseño temático y visual atractivo", "Animaciones y efectos interactivos", "Responsive design", "Optimización de performance"],
    github: "https://github.com/IngBenichi/battle-zone-landing-page", demo: "https://v0-battle-zone-landing-page.vercel.app/" },
];

export const experience = [
  { company: "Domotes S.A.S", logo: "/domotes_ltda_logo.jpeg", position: "Backend Developer Junior", period: "Dic 2024 — Actualidad", location: "Barranquilla, Atlántico, Colombia · Presencial",
    description: "En mi rol, desarrollo y mantengo sistemas backend escalables utilizando Laravel y microservicios basados en Python. Me enfoco en escribir código limpio y eficiente, siguiendo las mejores prácticas de desarrollo de software y patrones arquitectónicos para asegurar la mantenibilidad y el rendimiento.",
    achievements: ["Desarrollé y mantuve sistemas backend escalables usando Laravel y microservicios en Python", "Construí y gestioné pipelines de CI/CD aprovechando Microsoft Azure", "Trabajé con contenedores Docker para crear entornos consistentes y optimizar los despliegues", "Administré y optimicé bases de datos, asegurando alto rendimiento y confiabilidad", "Diseñé e implementé APIs RESTful, siguiendo las mejores prácticas", "Contribuí a mantener una arquitectura de sistema robusta, escalable y de alta calidad"] },
  { company: "ARC4M", logo: "/arc4m_logo.jpeg", position: "Co-Founder & Software Engineer", period: "Ene 2024 — Actualidad", location: "Barranquilla, Atlántico, Colombia · Remoto",
    description: "Como cofundador y software engineer en ARC4M, lidero el desarrollo de soluciones tecnológicas innovadoras, participando en la toma de decisiones estratégicas y en la implementación de arquitecturas robustas para nuestros productos y servicios.",
    achievements: ["Co-fundé la empresa y participé en la definición de la visión tecnológica", "Diseñé e implementé arquitecturas escalables para productos SaaS", "Lideré equipos de desarrollo en proyectos de software a medida", "Implementé prácticas de DevOps y despliegue continuo", "Colaboré con clientes para entender y resolver necesidades técnicas complejas"] },
];

export const education = {
  degree: "Ingeniería en Sistemas",
  school: "Universidad de la Costa CUC",
  period: "Feb 2023 — Dic 2027 (En curso)",
  intro: "Formación académica sólida en ingeniería de sistemas, complementada con proyectos prácticos, participación en actividades extracurriculares y un enfoque constante en el aprendizaje de nuevas tecnologías.",
  description: "Actualmente cursando la carrera de Ingeniería en Sistemas, con énfasis en desarrollo de software, arquitectura de sistemas y tecnologías backend. He participado en proyectos colaborativos, hackathons universitarios y actividades de investigación.",
  courses: ["Fundamentos de Programación", "Gestión de Bases de Datos", "Ingeniería de Software", "Redes de Computadoras", "Desarrollo Web", "Arquitectura de Computadores", "Sistemas Distribuidos", "Seguridad Informática"],
  activities: ["Participación en hackathons y competencias de programación universitaria", "Miembro activo del semillero de investigación en tecnologías backend", "Desarrollo de proyectos académicos enfocados en APIs y microservicios", "Colaboración en iniciativas de software libre y mentoría a estudiantes de semestres inferiores"],
};

export const certificates = [
  ["Django", "django"], ["DevOps", "devops"], ["Django REST", "django_rest"], ["Docker", "docker"], ["FastAPI", "fastapi"],
  ["Inteligencia Artificial", "ia"], ["Laravel REST", "laravel_rest"], ["Laravel", "laravel"], ["OAuth", "oauth"], ["OWASP", "owasp"],
].map(([name, file]) => ({ name, image: `/${file}.png` }));
