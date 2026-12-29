
import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function openMenu() {
    setIsMenuOpen(true);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header openMenu={openMenu} />

      <div className="flex flex-1">
        <Sidebar
          isOpen={isMenuOpen}
          closeMenu={closeMenu}
        />
        <Main />
      </div>
    </div>
  );
}

export default App;
