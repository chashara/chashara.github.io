import Header from './components/Header'
import Projects from './components/Projects'
import About from './components/About'
import Stack from './components/Stack'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Projects />
        <About />
        <Stack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
