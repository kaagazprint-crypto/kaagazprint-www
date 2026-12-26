import TBanner from '../components/Terms/TBanner'
import TermsBody from '../components/Terms/TermsBody'
import Navbar from '../components/sub/Navbar'
import Footer from "../components/main/Footer"
import { useEffect } from 'react'

const Page2 = () => {
  useEffect(() => {
    // Open at the top, or at the section named in the address (#cancellation and so on).
    const id = window.location.hash.slice(1);
    const el = id && document.getElementById(id);
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }, [])
  return (
    <div>
      <Navbar />
      <TBanner />
      <TermsBody />
      <Footer />
    </div>
  )
}

export default Page2
