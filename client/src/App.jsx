
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-6">
          <h2 className="text-2xl font-bold">
            داشبورد
          </h2>

          <p className="mt-4 text-gray-600">
            به پنل مدیریت خوش آمدید.
          </p>
        </main>
      </div>
    </div>
  );
}

export default App;
