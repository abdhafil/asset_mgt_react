import AppRouter from "./router/AppRouter";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <AppRouter />
      </div>
    </>
  );
}

export default App;
