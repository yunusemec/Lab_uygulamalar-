function App() {
  return (
    <div className="wrapper">

      {/* HEADER - Sayfanın en üstü, isim ve menü */}
      <header>
        <span className="site-title">Yunus'un Portföyü</span>
        <nav>
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projelerim</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      {/* MAIN - Sayfanın asıl içeriği */}
      <main>

        {/* HAKKIMDA BÖLÜMÜ */}
        <section id="hakkimda">
          <h2>Hakkımda</h2>
          <div className="about-content">
            <p>Merhaba! Ben Yunus, yazılım mühendisliği öğrencisiyim.</p>
            <ul className="skill-tags">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React</li>
              <li>TypeScript</li>
              <li>Git</li>
            </ul>
          </div>
        </section>

        {/* PROJELER BÖLÜMÜ */}
        <section id="projeler">
          <h2>Projelerim</h2>
          <div className="project-grid">

            <article className="project-card">
              <h3>Proje 1</h3>
              <p>Bu proje hakkında kısa bir açıklama.</p>
              <ul className="skill-tags">
                <li>React</li>
                <li>TypeScript</li>
              </ul>
            </article>

            <article className="project-card">
              <h3>Proje 2</h3>
              <p>Bu proje hakkında kısa bir açıklama.</p>
              <ul className="skill-tags">
                <li>JavaScript</li>
                <li>CSS</li>
              </ul>
            </article>

            <article className="project-card">
              <h3>Proje 3</h3>
              <p>Bu proje hakkında kısa bir açıklama.</p>
              <ul className="skill-tags">
                <li>Git</li>
                <li>Node.js</li>
              </ul>
            </article>

          </div>
        </section>

        {/* İLETİŞİM BÖLÜMÜ */}
        <section id="iletisim">
          <h2>İletişim</h2>
          <form>
            <div className="form-group">
              <label htmlFor="isim">İsim</label>
              <input type="text" id="isim" placeholder="Adın Soyadın" />
            </div>
            <div className="form-group">
              <label htmlFor="email">E-posta</label>
              <input type="email" id="email" placeholder="mail@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="mesaj">Mesaj</label>
              <textarea id="mesaj" rows={5} placeholder="Mesajın..."></textarea>
            </div>
            <button type="submit">Gönder</button>
          </form>
        </section>

      </main>

      {/* FOOTER - Sayfanın en altı */}
      <footer>
        <p>© 2026 Yunus. Tüm hakları saklıdır.</p>
      </footer>

    </div>
  )
}

export default App