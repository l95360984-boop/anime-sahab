import React, { useMemo, useState } from 'react'
import { Search, Heart, Play, Compass, Bookmark, ExternalLink, Menu, X, Sparkles } from 'lucide-react'

const animeList = [
  { id: 1, title: 'هجوم العمالقة', en: 'Attack on Titan', genre: 'أكشن', year: 2013, rating: '9.1', episodes: 25, color: 'red', desc: 'في عالم تحاصره أسوار ضخمة، يبدأ البشر معركة يائسة للبقاء بعد ظهور العمالقة.', image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=900&q=85' },
  { id: 2, title: 'قاتل الشياطين', en: 'Demon Slayer', genre: 'مغامرة', year: 2019, rating: '8.7', episodes: 26, color: 'green', desc: 'رحلة تانجيرو لإنقاذ أخته ومواجهة الشياطين في عالم مليء بالمخاطر.', image: 'https://images.unsplash.com/photo-1601850494422-3cf14624b0b3?auto=format&fit=crop&w=900&q=85' },
  { id: 3, title: 'ون بيس', en: 'One Piece', genre: 'مغامرة', year: 1999, rating: '9.0', episodes: 1000, color: 'blue', desc: 'ينطلق لوفي وطاقمه في رحلة بحرية بحثاً عن الكنز الأسطوري ون بيس.', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85' },
  { id: 4, title: 'جوجوتسو كايسن', en: 'Jujutsu Kaisen', genre: 'أكشن', year: 2020, rating: '8.6', episodes: 24, color: 'purple', desc: 'طالب ثانوي يدخل عالماً خفياً من اللعنات والسحرة بعد حادثة غير متوقعة.', image: 'https://images.unsplash.com/photo-1560972550-aba3456b5564?auto=format&fit=crop&w=900&q=85' },
  { id: 5, title: 'سباي × فاميلي', en: 'Spy x Family', genre: 'كوميديا', year: 2022, rating: '8.5', episodes: 12, color: 'pink', desc: 'جاسوس محترف يشكّل عائلة مزيفة، لكن لكل فرد فيها سر غير عادي.', image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85' },
  { id: 6, title: 'فول ميتال ألكيميست', en: 'Fullmetal Alchemist: Brotherhood', genre: 'دراما', year: 2009, rating: '9.2', episodes: 64, color: 'gold', desc: 'أخوان يبحثان عن حجر الفلاسفة لاستعادة ما خسراه بسبب تجربة محرمة.', image: 'https://images.unsplash.com/photo-1541562232579-512a21360020?auto=format&fit=crop&w=900&q=85' },
]
const platforms = [
  { name: 'Crunchyroll', detail: 'منصة متخصصة بالأنمي', url: 'https://www.crunchyroll.com/', color: '#f47521' },
  { name: 'Netflix', detail: 'أنميات وأعمال حصرية', url: 'https://www.netflix.com/', color: '#e50914' },
  { name: 'شاهد', detail: 'محتوى ترفيهي في المنطقة', url: 'https://shahid.mbc.net/', color: '#6d4aff' },
  { name: 'YouTube – Muse Asia', detail: 'حلقات مرخّصة حسب المنطقة', url: 'https://www.youtube.com/@MuseAsia', color: '#ff0033' },
]
const genres = ['الكل', 'أكشن', 'مغامرة', 'كوميديا', 'دراما']

export default function App() {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('الكل')
  const [tab, setTab] = useState('discover')
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('anime-favs') || '[]'))
  const [selected, setSelected] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)

  const toggleFavorite = (id) => {
    const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id]
    setFavorites(next)
    localStorage.setItem('anime-favs', JSON.stringify(next))
  }
  const filtered = useMemo(() => animeList.filter(a =>
    (tab !== 'favorites' || favorites.includes(a.id)) &&
    (genre === 'الكل' || a.genre === genre) &&
    `${a.title} ${a.en}`.toLowerCase().includes(query.toLowerCase())
  ), [query, genre, tab, favorites])

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={() => {setTab('discover');setSelected(null)}}><span className="brand-mark">雲</span><span>أنمي <b>سحاب</b></span></a>
      <nav className={mobileMenu ? 'nav open' : 'nav'}>
        <button className={tab === 'discover' ? 'nav-link active' : 'nav-link'} onClick={() => {setTab('discover');setMobileMenu(false)}}><Compass size={17}/> اكتشف</button>
        <button className={tab === 'favorites' ? 'nav-link active' : 'nav-link'} onClick={() => {setTab('favorites');setMobileMenu(false)}}><Bookmark size={17}/> قائمتي</button>
        <a className="nav-link" href="#platforms" onClick={() => setMobileMenu(false)}>منصات المشاهدة</a>
      </nav>
      <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="القائمة">{mobileMenu ? <X/> : <Menu/>}</button>
      <div className="top-note"><span className="live-dot"/> اكتشف عالمك القادم</div>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14}/> دليلك لعالم الأنمي</span>
          <h1>قصتك القادمة<br/><span>تبدأ من هنا.</span></h1>
          <p>اكتشف أعمالاً جديدة، احفظ المفضلة، وانتقل إلى منصات المشاهدة القانونية بسهولة.</p>
          <button className="primary-btn" onClick={() => document.getElementById('catalog').scrollIntoView({behavior:'smooth'})}><Compass size={17}/> استكشف الأنميات</button>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-kanji">アニメ</div>
          <div className="hero-caption"><span>01 / اكتشاف</span><b>عالم من الحكايات</b></div>
        </div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <div><span className="eyebrow muted">مكتبة مختارة</span><h2>{tab === 'favorites' ? 'أنمياتك المفضلة' : 'اكتشف الأنمي'}</h2></div>
          <div className="search-wrap"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن أنمي..." aria-label="ابحث عن أنمي"/></div>
        </div>
        <div className="filters">{genres.map(g=><button key={g} onClick={()=>setGenre(g)} className={genre===g?'filter active':'filter'}>{g}</button>)}</div>
        {filtered.length ? <div className="anime-grid">{filtered.map(a=><article className="anime-card" key={a.id}>
          <button className="poster" onClick={()=>setSelected(a)} aria-label={`تفاصيل ${a.title}`}>
            <img src={a.image} alt={a.title} loading="lazy"/><span className="poster-overlay"/><span className="rating">★ {a.rating}</span><span className="poster-play"><Play fill="currentColor" size={18}/></span>
          </button>
          <div className="card-info"><div><h3>{a.title}</h3><p>{a.en} · {a.year}</p></div><button className={favorites.includes(a.id)?'heart saved':'heart'} onClick={()=>toggleFavorite(a.id)} aria-label="إضافة للمفضلة"><Heart size={19} fill={favorites.includes(a.id)?'currentColor':'none'}/></button></div>
          <div className="card-meta"><span>{a.genre}</span><span>{a.episodes} حلقة</span></div>
        </article>)}</div> : <div className="empty"><Bookmark size={28}/><h3>لا توجد نتائج هنا</h3><p>جرّب تغيير البحث أو التصنيف.</p></div>}
      </section>

      <section className="platform-section" id="platforms">
        <div className="section-heading"><div><span className="eyebrow muted">مشاهدة مسؤولة</span><h2>شاهد من المصدر الرسمي</h2></div><p className="section-desc">روابط مباشرة إلى منصات قانونية. التوفر واللغة والترجمة يختلف حسب بلدك.</p></div>
        <div className="platform-grid">{platforms.map(p=><a className="platform-card" href={p.url} target="_blank" rel="noreferrer" key={p.name}><span className="platform-icon" style={{'--accent':p.color}}>{p.name.slice(0,1)}</span><span className="platform-text"><b>{p.name}</b><small>{p.detail}</small></span><ExternalLink size={17}/></a>)}</div>
      </section>
    </main>

    <footer><a className="brand" href="#"><span className="brand-mark">雲</span><span>أنمي <b>سحاب</b></span></a><p>دليلك لاكتشاف الأنمي — لا نستضيف أو نعيد بث أي حلقات.</p><span>© 2026 أنمي سحاب</span></footer>

    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><section className="detail-modal" onClick={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={()=>setSelected(null)} aria-label="إغلاق"><X/></button>
      <img className="detail-image" src={selected.image} alt=""/>
      <div className="detail-content"><span className="eyebrow muted">{selected.genre} · {selected.year} · ★ {selected.rating}</span><h2>{selected.title}</h2><p className="english-title">{selected.en}</p><p>{selected.desc}</p><p className="episode-count">{selected.episodes} حلقة مدرجة في بيانات الدليل</p>
        <button className="primary-btn" onClick={()=>toggleFavorite(selected.id)}><Heart size={17} fill={favorites.includes(selected.id)?'currentColor':'none'}/>{favorites.includes(selected.id)?'إزالة من قائمتي':'أضف إلى قائمتي'}</button>
        <div className="modal-platforms"><b>ابحث عنه في المنصات الرسمية</b>{platforms.map(p=><a href={p.url} target="_blank" rel="noreferrer" key={p.name}>{p.name} <ExternalLink size={14}/></a>)}</div>
      </div>
    </section></div>}
  </div>
}