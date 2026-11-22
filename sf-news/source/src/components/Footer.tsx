import { districts } from '../data/districts';
import { useApp } from '../store';
import { goDistrict } from './Header';

export default function Footer() {
  const { setDistrict } = useApp();
  return (
    <footer className="relative mt-0 bg-fog text-[#e9e4da]" data-colored>
      <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="font-mast text-4xl md:text-5xl">San Fierro News</p>
            <p className="mt-3 max-w-sm font-serif italic text-[#e9e4da]/70">
              Официальное издание города San Fierro. Пишем о тумане так, чтобы сквозь него было видно.
            </p>
          </div>
          <nav aria-label="Районы в подвале">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">Районы</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 font-sans text-sm">
              {districts.map((d) => (
                <li key={d.id}>
                  <button className="link-u text-left" onClick={() => goDistrict(d.id, setDistrict)}>
                    {d.name} <span className="text-[#e9e4da]/50">· {d.section}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Редакция">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">Редакция</h2>
            <ul className="mt-4 space-y-2 font-sans text-sm">
              <li><a className="link-u" href="#author">О редакции</a></li>
              <li><a className="link-u" href="#author">Контакты</a></li>
              <li><a className="link-u" href="#author">Предложить новость</a></li>
            </ul>
            <p className="mt-6 font-mono text-[11px] leading-relaxed text-[#e9e4da]/60">
              Редакция: San Fierro, Downtown
              <br />
              Новости принимаются круглосуточно
            </p>
          </nav>
        </div>
        <div className="mt-12 border-t-[3px] border-double border-[#e9e4da]/40 pt-6 font-mono text-[11px] uppercase tracking-wider">
          <p>© San Fierro News • Evolve RP • Главный редактор — Rafael Romanov</p>
          <p className="mt-2 normal-case tracking-normal text-[#e9e4da]/50">Все события вымышлены и происходят в рамках ролевой игры</p>
        </div>
      </div>
    </footer>
  );
}
