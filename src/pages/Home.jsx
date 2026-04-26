import { useRef } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Booking from "../components/Booking";

function Home() {
  const bookingRef = useRef(null);

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar />
      <Hero onBookClick={scrollToBooking} />
      <Services />
      <Testimonials />
      <div ref={bookingRef}>
        <Booking />
      </div>
    </>
  );
}

export default Home;