import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'

function Portfolio() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-3">
          <h1 className="text-xl font-bold text-blue-800 dark:text-blue-300">
            Yunus'un Portföyü
          </h1>
          <nav>
            <ul className="flex flex-wrap gap-2">
              <li>
                <a href="#hakkimda" className="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">
                  Hakkımda
                </a>
              </li>
              <li>
                <a href="#projeler" className="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">
                  Projeler
                </a>
              </li>
              <li>
                <a href="#iletisim" className="px-3 py-1 rounded-md text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-800 transition-colors">
                  İletişim
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* HAKKIMDA */}
      <section id="hakkimda" className="py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center md:text-left">
              Hakkımda
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              Merhaba! Ben Yunus, yazılım mühendisliği öğrencisiyim. 
              Modern web teknolojileriyle kullanıcı dostu arayüzler oluşturuyorum.
            </p>
            <ul className="flex flex-wrap gap-2">
              {['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Git'].map((skill) => (
                <li key={skill} className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PROJELER */}
      <section id="projeler" className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Projelerim
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card variant="elevated" title="Proje 1">
              <p className="text-sm mb-4">React ve TypeScript ile yapılmış web uygulaması.</p>
              <ul className="flex flex-wrap gap-2">
                <li className="bg-blue-800 text-white px-2 py-0.5 rounded-full text-xs">React</li>
                <li className="bg-blue-800 text-white px-2 py-0.5 rounded-full text-xs">TypeScript</li>
              </ul>
            </Card>
            <Card variant="elevated" title="Proje 2">
              <p className="text-sm mb-4">Node.js ile yapılmış REST API projesi.</p>
              <ul className="flex flex-wrap gap-2">
                <li className="bg-blue-800 text-white px-2 py-0.5 rounded-full text-xs">Node.js</li>
                <li className="bg-blue-800 text-white px-2 py-0.5 rounded-full text-xs">CSS</li>
              </ul>
            </Card>
            <Card variant="elevated" title="Proje 3">
              <p className="text-sm mb-4">OpenWeather API ile hava durumu uygulaması.</p>
              <ul className="flex flex-wrap gap-2">
                <li className="bg-blue-800 text-white px-2 py-0.5 rounded-full text-xs">JavaScript</li>
                <li className="bg-blue-800 text-white px-2 py-0.5 rounded-full text-xs">API</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section id="iletisim" className="py-16 px-4">
        <div className="max-w-lg mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">
            İletişim
          </h2>
          <form className="space-y-4">
            <Input id="name" label="Ad Soyad" placeholder="Adın Soyadın" />
            <Input id="email" label="E-posta" type="email" placeholder="mail@example.com" />
            <div className="space-y-1">
              <label htmlFor="mesaj" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Mesaj
              </label>
              <textarea
                id="mesaj"
                rows={5}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600"
                placeholder="Mesajın..."
              />
            </div>
            <Button variant="primary" size="lg" type="submit">
              Gönder
            </Button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 text-center py-6 px-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>© 2026 Yunus. Tüm hakları saklıdır.</p>
      </footer>

    </div>
  )
}

export default Portfolio