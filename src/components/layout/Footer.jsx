import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, PhoneCall } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import UzbekistanFlag from '../common/UzbekistanFlag';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ color: '#ffffff', marginBottom: 14 }}>
              <UzbekistanFlag width={34} height={20} />
              <span>
                My<span style={{ color: '#38bdf8' }}>Uzbekistan</span>
              </span>
            </Link>
            <p style={{ color: '#a5bfe0', fontSize: '0.92rem', lineHeight: 1.65, maxWidth: 360 }}>
              {t.footer.about}
            </p>
          </div>

          <div>
            <h4>{t.footer.quickLinks}</h4>
            <ul className="footer-links">
              <li><Link to="/laws">{t.nav.laws}</Link></li>
              <li><Link to="/services">{t.nav.services}</Link></li>
              <li><Link to="/categories">{t.nav.categories}</Link></li>
              <li><Link to="/tools">{t.nav.tools}</Link></li>
              <li><Link to="/news">{t.nav.news}</Link></li>
              <li><Link to="/faq">{t.nav.faq}</Link></li>
              <li><Link to="/contact">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.officialPortals}</h4>
            <ul className="footer-links">
              <li>
                <a href="https://lex.uz" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Lex.uz — Qonunchilik bazasi <ExternalLink size={13} />
                </a>
              </li>
              <li>
                <a href="https://my.gov.uz" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  My.gov.uz — YaIDXP <ExternalLink size={13} />
                </a>
              </li>
              <li>
                <a href="https://gov.uz" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Gov.uz — Hukumat portali <ExternalLink size={13} />
                </a>
              </li>
              <li>
                <a href="https://advice.uz" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Advice.uz — Huquqiy axborot <ExternalLink size={13} />
                </a>
              </li>
              <li>
                <a href="https://pm.gov.uz" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  PM.gov.uz — Virtual qabulxona <ExternalLink size={13} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.emergency}</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PhoneCall size={15} color="#38bdf8" /> <strong>101</strong> — Yong‘in xavfsizligi
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PhoneCall size={15} color="#38bdf8" /> <strong>102</strong> — Ichki ishlar (IIO)
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PhoneCall size={15} color="#38bdf8" /> <strong>103</strong> — Tez tibbiy yordam
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PhoneCall size={15} color="#38bdf8" /> <strong>104</strong> — Gaz xizmati
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PhoneCall size={15} color="#38bdf8" /> <strong>1050</strong> — FVV Qutqaruv xizmati
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <PhoneCall size={15} color="#38bdf8" /> <strong>1008</strong> — Adliya ishonch telefoni
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>O‘zbekiston Respublikasi • Toshkent</span>
        </div>
      </div>
    </footer>
  );
}
