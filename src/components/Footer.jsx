import { useState } from 'react';
import topArrow from '../assets/icons/top_arrow.svg';
import downArrow from '../assets/icons/down_arrow.svg';
import instagram from '../assets/icons/instagram.svg';
import tiktok from '../assets/icons/tik-tok.svg';
import pinterest from '../assets/icons/pinterest.svg';
import logoPlaceholder from '../assets/images/logo-placeholder.svg';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const [openIndexes, setOpenIndexes] = useState([]);
  const navigate = useNavigate(); // pour naviguer via onClick

  const sections = [
    {
      title: 'Navigation',
      links: ['Accueil', 'Artistes', 'Flashs', 'Tatouages'],
    },
    {
      title: 'Aide',
      links: ['À propos', 'FAQ', 'Nous contacter'],
    },
    {
      title: 'Vous êtes tatoueur ?',
      links: ['Rejoindre gratuitement', 'En savoir plus'],
    },
    {
      title: 'Mentions légales',
      links: ['Conditions', 'Confidentialité', 'Cookies'],
    },
  ];

  // Routes de la section Navigation
  const linksRoutes = {
    Accueil: '/',
    Artistes: '/?type=artistes',
    Flashs: '/?type=flashs',
    Tatouages: '/?type=tatouages',
  };

  const toggleSection = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <footer className="bg-soft_black text-white py-10">
      <div className="flex flex-col-reverse lg:flex-row w-full gap-4 px-20">
        {/* Bloc sections */}
        <div className="w-full flex flex-col lg:flex-row justify-between gap-4">
          {sections.map((section, index) => (
            <div key={index} className="flex flex-col flex-1">
              {/* Titre + flèche */}
              <button
                className="w-full flex items-center justify-between p-4 text-white font-roboto text-sm font-[700] not-italic leading-normal lg:cursor-default"
                onClick={() => toggleSection(index)}
              >
                {section.title}
                <span className="lg:hidden">
                  <img
                    src={openIndexes.includes(index) ? topArrow : downArrow}
                    alt="Toggle"
                    className="w-4 h-4"
                  />
                </span>
              </button>

              {/* Liens */}
              <div
                className={`flex flex-col gap-1 px-4 pb-4 ${
                  openIndexes.includes(index) ? 'block' : 'hidden'
                } lg:block`}
              >
                {section.links.map((item, i) =>
                  section.title === 'Navigation' ? (
                    <p
                      key={i}
                      onClick={() => navigate(linksRoutes[item])}
                      className="text-[rgba(242,242,242,0.7)] font-roboto text-sm font-normal not-italic leading-normal cursor-pointer hover:text-white"
                    >
                      {item}
                    </p>
                  ) : (
                    <p
                      key={i}
                      className="text-[rgba(242,242,242,0.7)] font-roboto text-sm font-normal not-italic leading-normal"
                    >
                      {item}
                    </p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bloc application */}
        <div className="lg:w-1/5 w-full p-4 rounded shadow">
          <p className="text-white font-roboto text-sm font-bold not-italic leading-normal">
            Application bientôt disponible !
          </p>
          <button
            type="button"
            className="flex items-center justify-center w-40 mt-2 text-white bg-black h-12 rounded-xl"
          >
            <div className="mr-2">
              <svg viewBox="0 0 384 512" width="24">
                <path
                  fill="currentColor"
                  d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                ></path>
              </svg>
            </div>
            <div>
              <div className="text-xs">Download on the</div>
              <div className="-mt-1 font-sans text-lg font-semibold">
                App Store
              </div>
            </div>
          </button>

          <button
            type="button"
            className="flex items-center justify-center w-40 mt-2 text-white bg-black rounded-lg h-12"
          >
            <div className="mr-2">
              <svg viewBox="30 336.7 120.9 129.2" width="24">
                <path
                  fill="#FFD400"
                  d="M119.2,421.2c15.3-8.4,27-14.8,28-15.3c3.2-1.7,6.5-6.2,0-9.7  c-2.1-1.1-13.4-7.3-28-15.3l-20.1,20.2L119.2,421.2z"
                />
                <path
                  fill="#FF3333"
                  d="M99.1,401.1l-64.2,64.7c1.5,0.2,3.2-0.2,5.2-1.3  c4.2-2.3,48.8-26.7,79.1-43.3L99.1,401.1L99.1,401.1z"
                />
                <path
                  fill="#48FF48"
                  d="M99.1,401.1l20.1-20.2c0,0-74.6-40.7-79.1-43.1  c-1.7-1-3.6-1.3-5.3-1L99.1,401.1z"
                />
                <path
                  fill="#3BCCFF"
                  d="M99.1,401.1l-64.3-64.3c-2.6,0.6-4.8,2.9-4.8,7.6  c0,7.5,0,107.5,0,113.8c0,4.3,1.7,7.4,4.9,7.7L99.1,401.1z"
                />
              </svg>
            </div>
            <div>
              <div className="text-xs">GET IT ON</div>
              <div className="-mt-1 font-sans text-lg font-semibold">
                Google Play
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Ligne de séparation */}
      <div className="border-t border-gray-600 my-6 w-full" />

      {/* Ligne du bas */}
      <div className="flex flex-row items-center justify-between gap-4 px-20">
        <p className="text-[rgba(242,242,242,0.7)] font-roboto text-sm">
          © 2025 placeholder
        </p>

        <img
          src={logoPlaceholder}
          alt="Logo Footer"
          className="h-6 hidden lg:block"
        />

        <div className="flex items-center gap-3 text-white">
          <img src={instagram} alt="Icon 1" className="h-5 w-auto" />
          <img src={tiktok} alt="Icon 2" className="h-5 w-auto" />
          <img src={pinterest} alt="Icon 3" className="h-5 w-auto" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
