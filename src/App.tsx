import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Work } from "@/components/sections/work"

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
    </>
  )
}
