import './App.css'

function App() {
  const siteName = 'Алимаркет'
  const slogan = 'Интернет-магазин '
  const year = new Date().getFullYear()

  return (
    <div className="page">
      <header className="header">
        <h1 className="title">{siteName}</h1>
        <p className="slogan">{slogan}</p>
      </header>

      <main className="content">
        <p className="text">
          Добро пожаловать в {siteName}! У нас вы найдёте смартфоны, ноутбуки,
          наушники и аксессуары от проверенных производителей. Официальная
          гарантия, быстрая доставка и честные цены.
        </p>

        <ul className="list">
          <li className="list-item">Смартфоны и планшеты</li>
          <li className="list-item">Ноутбуки и компьютеры</li>
          <li className="list-item">Наушники и аудиотехника</li>
          <li className="list-item">Аксессуары и гаджеты</li>
        </ul>

        <a
          className="button"
          href="https://example.com/catalog"
          target="_blank"
          rel="noreferrer"
        >
          Перейти в каталог
        </a>
      </main>

      <footer className="footer">
        <p>
          © {year} {siteName}. Все права защищены.
        </p>
      </footer>
    </div>
  )
}

export default App
