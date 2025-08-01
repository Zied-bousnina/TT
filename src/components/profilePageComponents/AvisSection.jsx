import AvisComponent from './AvisComponent';
import whiteStar from '../../assets/icons/star_white_icon.svg';

const AvisSection = ({ setAvisModal, avis, rate }) => {
  console.log('Avis reçus :', avis);

const maxAvis = 4;
const limitedAvis = avis.slice().reverse().slice(0, maxAvis); // max 4 avis, inversé
const leftAvis = limitedAvis.slice(0, 2);
const rightAvis = limitedAvis.slice(2, 4);
  return (
    <div className="flex flex-col w-full gap-8" id="avis">
      <div className="flex flex-row justify-between">
        <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-normal">
          Avis
        </p>
        <div className="flex flex-row gap-[0.38rem] items-center">
          <img src={whiteStar} className="w-[1.125rem] h-[1.0625rem]" />
          <p className="text-[#F2F2F2] font-inter text-[1.375rem] font-semibold leading-normal">
            {rate}
          </p>
        </div>
      </div>

      <div className="flex flex-row gap-8 items-stretch">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-8 flex-1">
          {leftAvis.map((a, index) => (
            <AvisComponent
              key={index}
              userName={a.user}
              userInitial={a.user?.[0]?.toUpperCase() || '?'}
              rating={a.avis}
              date={a.date}
              comment={a.message}
              imageUrl={a.image || undefined}
            />
          ))}
        </div>

        {/* Séparateur vertical */}
        {rightAvis.length > 0 && (
          <>
            <div className="w-[1px] bg-[#303030] self-stretch rounded-full" />
            {/* Colonne droite */}
            <div className="flex flex-col gap-8 flex-1">
              {rightAvis.map((a, index) => (
                <AvisComponent
                  key={index}
                  userName={a.user}
                  userInitial={a.user?.[0]?.toUpperCase() || '?'}
                  rating={a.avis}
                  date={a.date}
                  comment={a.message}
                  imageUrl={a.image || undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="items-start">
        <button
          className="bg-black px-6 py-3 rounded-full text-[#F2F2F2] font-inter text-base font-medium leading-normal"
          onClick={() => setAvisModal(true)}
        >
          Afficher les {avis.length} avis
        </button>
      </div>
    </div>
  );
};

export default AvisSection;
