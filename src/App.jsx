import Header from "./components/header";
import Footer from "./components/footer";
import Main from "./components/main";

function App() {
  return (
    <div className="flex flex-col h-full min-h-screen">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
