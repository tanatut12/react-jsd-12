import Hero from "./components/Hero";
import DetailSection from "../../components/DetailSection";
const HomePage = () => {
  return (
    <div className="flex flex-col gap-4">
      <Hero />
      <DetailSection />
    </div>
  );
};

export default HomePage;
