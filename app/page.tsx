import { Contact } from '@/components/Contact'
import { Flagship } from '@/components/Flagship'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Practice } from '@/components/Practice'
import { RevealObserver } from '@/components/RevealObserver'
import { StockLab } from '@/components/StockLab'

export default function Page() {
  return (
    <>
      <RevealObserver />
      <Header />
      <main id="main">
        <Hero />
        <Flagship />
        <StockLab />
        <Practice />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
