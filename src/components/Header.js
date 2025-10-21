
export default function Header() {
  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-indigo-50 via-sky-50 to-white">
      <div className="max-w-[1400px] mx-auto p-8 rounded-3xl bg-white/70 border border-white/40 shadow-xl backdrop-blur-md">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-fuchsia-600 to-amber-500">
            Мой любимый праздник — Новый год
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Этот праздник — про новый старт, тепло близких и простые радости: огоньки,
            снег и запах мандаринов. Здесь — атмосфера уюта и маленькая магия в деталях.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="col-span-2">
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <h2 className="text-xl font-semibold mb-3">✨ Традиции</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Украшать ёлку 🎄",
                    "Готовить праздничный ужин 🍲",
                    "Смотреть фейерверки 🎇",
                    "Дарить подарки 🎁",
                    "Загадывать желания 🕛",
                  ].map((t) => (
                    <li
                      key={t}
                      className="bg-white/60 border border-gray-200 rounded-lg p-3 text-sm flex items-center gap-3 shadow-sm"
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                      <span className="text-gray-800">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-36 hidden sm:block">
                <div className="rounded-xl overflow-hidden shadow-lg transform transition hover:scale-105">
                  <img
                    src="https://cdn1.ozonusercontent.com/s3/club-storage/images/article_image_752x940/385/c500/1fb997b6-ad7b-4ea5-b33a-3e2347ae6f9c.jpeg"
                    alt="Ёлка"
                    className="w-full h-36 object-cover"
                  />
                </div>
                <div className="mt-3 rounded-xl overflow-hidden shadow-lg transform transition hover:scale-105">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdtObX1GuKQycuHDhKsSRn4ZwVIyc5-n3HCw&s"
                    alt="Фейерверк"
                    className="w-full h-24 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <aside className="bg-gradient-to-tr from-white to-indigo-50 border border-gray-200 rounded-xl p-4 shadow-inner">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">🎁 Быстрые факты</h3>
            <dl className="text-sm text-gray-700 space-y-2">
              <div>
                <dt className="font-medium">Лучшее время</dt>
                <dd>Вечер и полночь — самый тёплый момент</dd>
              </div>
              <div>
                <dt className="font-medium">Главный символ</dt>
                <dd>Ёлка и огни</dd>
              </div>
              <div>
                <dt className="font-medium">Атмосфера</dt>
                <dd>Уют, семейность, надежда</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">🌍 Как отмечают в разных странах</h2>

          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gradient-to-r from-indigo-50 to-white">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Страна</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Особенности</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-sm text-gray-800">Россия</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Украшают дома, готовят "Оливье" и дарят подарки в полночь.</td>
                </tr>
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-sm text-gray-800">Япония</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Посещение храмов, специальные блюда и созерцание звёзд.</td>
                </tr>
                <tr className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 text-sm text-gray-800">США</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Вечеринки, фейерверки и обратный отсчёт в больших городах.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <footer className="text-center text-xs text-gray-500">
          Сейдахметов Абылайхан
        </footer>
      </div>
    </div>
  );
}
