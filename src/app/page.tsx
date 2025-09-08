import Header from "./components/Landing/Header";
import Hero from "./components/Landing/Hero";
import Trending from "./components/Landing/Trending";
import Reason from "./components/Landing/Reason";
import Faqs from "./components/Landing/Faqs";
import Footer from "./components/Landing/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Trending />
      <Reason />
      <Faqs />
      <Footer />
    </>
  );
}
