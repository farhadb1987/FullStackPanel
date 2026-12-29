
function Header() {
  return (
    <header className="flex items-center justify-between bg-white p-5 shadow-sm">
      <h1 className="text-xl font-bold text-blue-700">
        پنل مدیریت
      </h1>

      <div>
        <p className="font-bold text-gray-800">
          مدیر سیستم
        </p>
        <p className="text-sm text-gray-500">
          ادمین اصلی
        </p>
      </div>
    </header>
  );
}

export default Header;
