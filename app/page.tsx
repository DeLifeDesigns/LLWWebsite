import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Science from "./components/Science";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Science />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
