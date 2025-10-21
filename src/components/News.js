export default function News() {
    const news = [
      {
        title: "Открытие нового спортзала",
        text: "В школе открыт современный спортивный зал с новым оборудованием.",
        img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800",
      },
      {
        title: "Победа в олимпиаде",
        text: "Ученики нашей школы заняли 1 место в городской олимпиаде по математике.",
        img: "https://images.unsplash.com/photo-1588072432836-e10032774350?w=800",
      },
      {
        title: "Неделя экологии",
        text: "Прошла акция «Чистый двор» — ребята посадили 50 деревьев и убрали мусор.",
        img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800",
      },
      {
        title: "Новый кружок робототехники",
        text: "Теперь у нас можно изучать основы программирования и сборки роботов.",
        img: "https://static.tildacdn.com/tild3130-3265-4538-b763-363961626238/noroot.png",
      },
      {
        title: "День учителя",
        text: "Ученики поздравили педагогов, подготовили концерт и выставку рисунков.",
        img: "https://user72902.clients-cdnnow.ru/localStorage/news/b9/79/5c/6a/b9795c6a.jpg",
      },
      {
        title: "Обновление библиотеки",
        text: "Появились новые книги и уютные места для чтения.",
        img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800",
      },
    ];
  
    return (
      <div className="min-h-screen py-12 bg-gradient-to-b from-sky-50 via-indigo-50 to-white">
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Header */}
          <header className="flex items-center justify-center gap-4 mb-10">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
              alt="Логотип школы"
              className="w-12 h-12"
            />
            <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-700">
              Новости школы
            </h1>
          </header>
  
          {/* Grid с карточками */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((n, i) => (
              <article
                key={i}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition"
              >
                <img src={n.img} alt={n.title} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-indigo-600 mb-2">{n.title}</h2>
                  <p className="text-sm text-gray-700">{n.text}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    );
  }
  