import { useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects, type Project } from './components/Projects'
import { Stack } from './components/Stack'

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contato', href: '#contato' },
]

const PROJECTS: Project[] = [
  {
    name: 'Veilig',
    subtitle: 'Agendamento de Revisão de Motos',
    description:
      'Sistema web para concessionárias gerenciarem agendamentos de revisão de motos. Permite criar, consultar e alterar o status das reservas, com identificação anônima por sessão (sessionId), dispensando cadastro e login. O banco de dados impede reservas duplicadas no mesmo horário, mesmo diante de requisições simultâneas.',
    tech: ['Node.js', 'Fastify', 'Prisma', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS'],
    image: 'card-veilig-2.jpeg',
    imageAlt: 'Preview do projeto Veilig — Agendamento de Revisão de Motos',
    liveUrl: 'https://veilig-1.onrender.com/',
    githubUrl: 'https://github.com/renanfz/veilig',
    featured: true,
  },
  {
    name: 'Rota B',
    subtitle: 'Controle de Entregas',
    description:
      'Aplicação para acompanhamento de rotas e entregas, permitindo visualizar destinos e acompanhar o andamento das entregas.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'API'],
    image: 'card-rotab2.png',
    imageAlt: 'Preview do projeto Rota B — Controle de Entregas',
    liveUrl: 'https://renanfz.github.io/rotab-deliverys/',
    githubUrl: 'https://github.com/renanfz/deliverys',
    featured: true,
  }
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-canvas-default text-fg-default antialiased selection:bg-accent-muted selection:text-fg-default">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} links={NAV_LINKS} />
      <main>
        <Hero />
        <Projects projects={PROJECTS} />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
