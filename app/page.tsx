import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Preview from "@/components/Preview";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="space-y-32">
        <Hero />
        <Preview />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
