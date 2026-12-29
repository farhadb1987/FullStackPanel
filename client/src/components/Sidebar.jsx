
function Sidebar() {
  return (
    <aside className="w-60 shrink-0 min-h-screen bg-white border-l border-gray-200 p-4">
      <h2 className="text-lg font-bold mb-6">
        منوی مدیریت
      </h2>

      <nav aria-label="منوی مدیریت">
        <ul className="space-y-2">
          <li className="bg-blue-100 text-blue-700 p-3 rounded-lg">
            داشبورد
          </li>

          <li className="p-3 rounded-lg">
            کاربران
          </li>

          <li className="p-3 rounded-lg">
            تنظیمات
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
