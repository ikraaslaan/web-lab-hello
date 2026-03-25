import { useState, useEffect } from "react";
import "./App.css";
import { fetchProjects } from "./services/projectService";
import { applyFilters } from "./utils/projectHelpers";

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortField, setSortField] = useState("year");
  const [sortOrder, setSortOrder] = useState("desc");

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  const filteredProjects = applyFilters(projects, search, category, sortField, sortOrder);

  return (
    <>
      {/* Skip Navigation */}
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      <header>
        <h1>İkranur Aslan</h1>

        <nav aria-label="Ana navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        {/* HAKKIMDA */}
        <section id="hakkimda">
          <h2>Hakkımda</h2>

          <figure>
            <img
              src="/assets/profil.jpg"
              alt="İkranur Aslan'ın profil fotoğrafı"
            />
            <figcaption>İkranur Aslan</figcaption>
          </figure>

          <p>
            Yazılım mühendisliği öğrencisiyim.
          </p>
        </section>

        {/* PROJELER */}
        <section id="projeler">
          <h2>Projelerim</h2>

          <div className="filters">
            <input 
              type="text" 
              placeholder="Ara..." 
              value={search} 
              onChange={e => setSearch(e.target.value)} 
            />
            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="all">Tümü</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="fullstack">Fullstack</option>
            </select>
            <select value={sortField} onChange={e => setSortField(e.target.value)}>
              <option value="year">Yıl</option>
              <option value="title">Başlık</option>
            </select>
            <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
              <option value="desc">Azalan</option>
              <option value="asc">Artan</option>
            </select>
          </div>

          <div className="project-list">
            {loading && <p>Projeler yükleniyor...</p>}
            {error && <p className="error-msg">Hata: {error}</p>}
            {!loading && !error && filteredProjects.map(p => (
              <article key={p.id} className="project-card">
                {p.image && <img src={p.image} alt={p.title} />}
                <h3>{p.title} {p.featured && "⭐"}</h3>
                <p>{p.description}</p>
                <div className="tech-stack">
                  {p.tech.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
                <p className="project-meta"><strong>Yıl:</strong> {p.year} | <strong>Kategori:</strong> {p.category}</p>
                <div className="links">
                  {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer">Demo →</a>}
                  {p.sourceUrl && <a href={p.sourceUrl} target="_blank" rel="noreferrer">Kaynak Kod →</a>}
                </div>
              </article>
            ))}
            {!loading && !error && filteredProjects.length === 0 && (
              <p>Kriterlere uygun proje bulunamadı.</p>
            )}
          </div>
        </section>

        {/* İLETİŞİM */}
        <section id="iletisim">
          <h2>İletişim</h2>

          <form noValidate>
            <fieldset>
              <legend>İletişim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  minLength={2}
                  aria-describedby="name-error"
                />
                <small id="name-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  aria-describedby="email-error"
                />
                <small id="email-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Konu</label>
                <select
                  id="subject"
                  name="subject"
                  required
                  aria-describedby="subject-error"
                >
                  <option value="">Seçiniz</option>
                  <option value="is">İş Teklifi</option>
                  <option value="soru">Soru</option>
                  <option value="oneri">Öneri</option>
                </select>
                <small id="subject-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesaj</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  aria-describedby="message-error"
                ></textarea>
                <small id="message-error" className="error-msg" role="alert"></small>
              </div>

              <button type="submit">Gönder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer>
        <p>© 2025 İkranur Aslan</p>
      </footer>
    </>
  );
}

export default App;