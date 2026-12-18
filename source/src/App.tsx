import Header from "./components/Header";
import Hero from "./components/Hero";
import States from "./components/States";
import { Cities, Food, Landscapes, Numbers, Traits } from "./components/Sections";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <States />
        <Cities />
        <Landscapes />
        <Food />
        <Traits />
        <Numbers />
      </main>
      <Footer />
    </>
  );
}
