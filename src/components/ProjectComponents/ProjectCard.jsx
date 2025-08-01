import calendarIcon from '../../assets/icons/calendar_card_icon.svg';
import dayjs from 'dayjs';

const ProjectCard = ({ projectModel, onClick }) => {
  
  if (!projectModel) return null;

  
  const {
    image,
    status,
    name,
    shop,
    city,
    date,
    estimation,
    couverture,
  } = projectModel;

  const getStatusColor = (status) => {
    switch (status) {
      case 'en attente':
        return 'bg-[#FF8800]';
      case 'accepté':
      case 'confirmé':
        return 'bg-[#198038]';
      case 'annulé':
      case 'decliné':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const showDetails = status === 'accepté' || status === 'confirmé' || status === 'terminé';
  const displayDate =
  status === 'accepté'
    ? 'À définir'
    : date
    ? dayjs(date).format('DD/MM/YY')
    : '--/--/--';

  

  return (
    <div
      className={`
        relative aspect-square w-[21.5625rem]
        [@media(min-width:550px)]:w-full
        [@media(min-width:550px)]:max-w-full
        [@media(min-width:715px)]:w-[21.5625rem]
        group-[.grayscale]:w-[21.5625rem]
        rounded-2xl overflow-hidden shadow-lg bg-cover bg-center p-6 cursor-pointer
      `}
     style={{ backgroundImage: `url(${couverture})` }}
      onClick={onClick}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />

      {/* Badge status */}
      {status && (
        <div
          className={`absolute top-3 right-3 text-white text-xs font-semibold px-3 py-1 rounded-full capitalize z-20 ${getStatusColor(status)}`}
        >
          {status}
        </div>
      )}

      {/* Bas de carte */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-4 text-white">
        <h3 className="text-base font-semibold">{name}</h3>

        {showDetails && (
          <>
            {status !== 'accepté' && (
              <p className="text-sm text-white/70">
                {shop}, {city}
              </p>
            )}

            <div className="flex justify-between items-center text-sm mt-3">
              <div className="flex items-center gap-[0.38rem] text-white/80">
                <img src={calendarIcon} alt="" />
                <span className="text-white font-inter text-[0.875rem] font-semibold">
                  {displayDate}
                </span>
              </div>
              <div className="text-sm font-semibold">
                {estimation} €
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
