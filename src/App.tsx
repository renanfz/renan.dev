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
  },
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
