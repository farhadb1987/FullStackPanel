
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header />

      <div className="flex flex-1">
        <Sidebar />
        <Main />
      </div>
    </div>
  );
}

export default App;
