import "./styles/main.less";
import { Home } from "./components/home";
import { Layout } from "./components/layout/Layout";

function App() {
  return (
    <Layout>
      <Home />
    </Layout>
  );
}

export default App;
