
function Sidebar({ isOpen, closeMenu }) {
  const visibility = isOpen ? "block" : "hidden";

  return (
    <>
      {isOpen && (
        <button
          type="button"
          onClick={closeMenu}
          aria-label="بستن منو"
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
        />
      )}

      <aside className={`fixed right-0 top-0 z-40 h-screen w-60 bg-white p-4 lg:static lg:block lg:h-auto ${visibility}`}>
        <button
          type="button"
          onClick={closeMenu}
          className="mb-4 lg:hidden"
        >
          ✕ بستن
        </button>

        <h2 className="mb-5 text-lg font-bold">
          منوی مدیریت
        </h2>

        <ul className="space-y-3">
          <li className="rounded bg-blue-100 p-3">
            داشبورد
          </li>
          <li className="p-3">کاربران</li>
          <li className="p-3">تنظیمات</li>
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;
