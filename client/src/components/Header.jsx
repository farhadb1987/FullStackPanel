
function Header({ openMenu }) {
  return (
    <header className="flex items-center justify-between bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={openMenu}
          className="rounded border px-3 py-1 lg:hidden"
        >
          ☰
        </button>

        <h1 className="text-xl font-bold text-blue-700">
          پنل مدیریت
        </h1>
      </div>

      <div>
        <p className="font-bold">مدیر سیستم</p>
        <p className="text-sm text-gray-500">ادمین اصلی</p>
      </div>
    </header>
  );
}

export default Header;
