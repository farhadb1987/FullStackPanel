
function Main() {
  return (
    <main className="flex-1 p-6">
      <h2 className="mb-6 text-2xl font-bold">
        داشبورد
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-5 shadow-sm">
          <h3 className="text-gray-500">کل کاربران</h3>
          <p className="mt-3 text-3xl font-bold">125</p>
        </div>

        <div className="rounded-lg bg-white p-5 shadow-sm">
          <h3 className="text-gray-500">کاربران فعال</h3>
          <p className="mt-3 text-3xl font-bold text-green-600">
            98
          </p>
        </div>
      </div>
    </main>
  );
}

export default Main;
