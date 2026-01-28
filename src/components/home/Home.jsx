import { About, Calc, Intro, Discount, Employment, Work } from "./components";

export const Home = () => {
  return (
    <div>
      <Intro />
      <Calc />
      <Employment />
      <About />
      <Work />
      <Discount />
    </div>
  );
};
