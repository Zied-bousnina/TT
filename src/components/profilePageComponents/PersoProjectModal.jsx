import logo from '../../assets/images/logo-placeholder.svg';
import sendIcon from '../../assets/icons/send_message_icon.svg';
import uploadImageIcon from '../../assets/icons/add_image_icon.svg';
import { useState, useRef, useEffect } from 'react';
import FormBubble from './FormBubble';
import back from '../../assets/icons/back_arrow_icon.svg';

const questions = [
  {
    id: 1,
    type: 'intro',
    content:
      'Merci de m’avoir choisi 🙏 Répond à ces quelques questions pour m’envoyer ton brief !',
  },
  {
    id: 2,
    type: 'text',
    content: 'Décris-moi l’idée que tu as en tête 💡',
    field: 'idea',
  },
  {
    id: 3,
    type: 'image',
    content: 'Ajoute les images de référence de ton futur tattoo 🖼️',
    field: 'referenceImages',
  },
  {
    id: 4,
    type: 'options',
    content: 'Quelle taille préfères-tu ?',
    options: ['Petite', 'Moyenne', 'Grande'],
    field: 'size',
  },
  {
    id: 5,
    type: 'options',
    content: 'Et tu voudrais le faire où ?',
    options: [
      'Main',
      'Bras',
      'Épaule',
      'Poitrine',
      'Ventre',
      'Dos',
      'Cou',
      'Jambe',
      'Autre',
    ],
    field: 'placement',
  },
  {
    id: 6,
    type: 'options',
    content: 'T’as une idée de budget ?',
    options: ['50 - 150 €', '150 - 250 €', '250 - 500 €', '+ 500 €'],
    field: 'budget',
  },
];

const PersoProjectModal = ({
  onClose,
  handleSubmitPersonnalProject,
  setWhereAmI,
  artistData,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [chatHistory, setChatHistory] = useState([
    { text: questions[0].content, fromUser: false },
  ]);
  const [textareaValue, setTextareaValue] = useState('');
  const textareaRef = useRef(null);
  const scrollRef = useRef(null);
  const [formComplete, setFormComplete] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [restoredHistory, setRestoredHistory] = useState([]);
  const [resumeIndex, setResumeIndex] = useState(null);

  const scrollToBottom = () => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  };

  useEffect(() => setWhereAmI('PersoProjectModal'), []);
  useEffect(() => scrollToBottom(), [chatHistory]);

  useEffect(() => {
    const current = questions[currentQuestionIndex];
    if (current?.type === 'intro') {
      const timeout = setTimeout(
        () => advanceToNextQuestion(currentQuestionIndex + 1),
        10
      );
      return () => clearTimeout(timeout);
    }
  }, [currentQuestionIndex]);

  const advanceToNextQuestion = (nextIndex) => {
    const next = questions[nextIndex];

    if (!next) {
      setFormComplete(true);
      return;
    }

    // 🔐 NE PAS afficher la prochaine question si on est en train de rejouer des réponses
    if (
      restoredHistory.length === 0 &&
      !chatHistory.find((e) => e.text === next.content && !e.fromUser)
    ) {
      setChatHistory((prev) => [
        ...prev,
        { text: next.content, fromUser: false },
      ]);
    }

    // Si on avait un point de reprise, on le suit
    if (resumeIndex !== null) {
      setCurrentQuestionIndex(resumeIndex);
      setResumeIndex(null);
    } else {
      setCurrentQuestionIndex(nextIndex);
    }
  };

  const restoreFollowing = () => {
    if (restoredHistory.length > 0) {
      setChatHistory((prev) => [...prev, ...restoredHistory]);
      setRestoredHistory([]);
      setResumeIndex(null);
    }
  };

  const handleSendTextAnswer = () => {
    const current = questions[currentQuestionIndex];
    const field = current.field;
    if (!textareaValue.trim()) return;

    setAnswers((prev) => ({ ...prev, [field]: textareaValue.trim() }));
    setChatHistory((prev) => [
      ...prev,
      { text: textareaValue.trim(), fromUser: true },
    ]);
    setTextareaValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    restoreFollowing();
    advanceToNextQuestion(currentQuestionIndex + 1);
  };

  const current = questions[currentQuestionIndex];

  return (
    <div className="fixed inset-0 z-40 bg-[#1A1A1A] flex flex-col items-center">
      {/* Header */}
      <div className="w-full bg-black px-6 py-3 flex justify-start mb-6">
        <button onClick={onClose}>
          <img src={logo} alt="Fermer" className="w-[2rem] h-[2.4rem]" />
        </button>
      </div>

      {/* Title */}
      <div className="flex flex-row items-center justify-between w-full max-w-[34.375rem] mb-6">
        <button
          className="p-4 bg-[#252525] rounded-full -ml-16"
          onClick={onClose}
        >
          <img src={back} alt="" />
        </button>
        <p className="text-white font-inter text-2xl font-semibold">
          Nouveau projet
        </p>
        <div></div>
      </div>

      {/* Chat Area */}
      <div
        ref={scrollRef}
        className="flex-1 w-full max-w-[34.375rem] overflow-y-auto px-6 py-6 scrollbar-hide bg-[#252525] rounded-t-2xl"
      >
        <div className="w-full items-center flex flex-col gap-3 mb-8">
          <img
            src={artistData.avatar}
            alt=""
            className="w-[3.75rem] h-[3.75rem] object-cover rounded-full"
          />
          <p className="text-[#FFF] text-center font-inter text-[1rem] font-semibold leading-normal">
            {artistData.name}
          </p>
        </div>

        {chatHistory.map((entry, index) => {
          const isAnswer = entry.fromUser;
          const questionIndex = questions.findIndex(
            (q) => q.content === chatHistory[index - 1]?.text
          );
          const canEdit = isAnswer && questionIndex >= 0;

          return (
            <div key={index} className="flex items-start gap-2">
              {canEdit && (
                <button
                  onClick={() => {
                    const question = questions[questionIndex];
                    const alreadyAnswered =
                      answers[question.field] !== undefined;

                    if (alreadyAnswered) {
                      setResumeIndex(currentQuestionIndex); // ← Seulement si déjà répondu
                    } else {
                      setResumeIndex(null); // ← On reste sur la question si pas encore répondue
                    }

                    setCurrentQuestionIndex(questionIndex);
                    setSelectedOption(answers[question.field] || null);
                    setTextareaValue(answers[question.field] || '');

                    const remainingHistory = chatHistory.slice(index + 1);
                    setRestoredHistory(remainingHistory);

                    const newChat = chatHistory.slice(0, index);
                    setChatHistory(newChat);

                    setAnswers((prev) => {
                      const newAnswers = { ...prev };
                      delete newAnswers[question.field];
                      return newAnswers;
                    });

                    setFormComplete(false);
                  }}
                  className="text-white text-xs mt-1"
                >
                  ✎
                </button>
              )}
              <FormBubble text={entry.text} fromUser={entry.fromUser} />
            </div>
          );
        })}

        {/* Option Buttons */}
        {current?.type === 'options' && !formComplete && (
          <div className="w-full flex justify-end mb-2">
            <div className="max-w-[60%] rounded-2xl text-white text-sm font-inter leading-snug">
              <div className="flex flex-wrap gap-2 justify-end">
                {current.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedOption(opt)}
                    className={`px-6 py-3 text-[1rem] font-inter leading-normal rounded-full ${
                      selectedOption === opt
                        ? 'bg-[rgba(68,68,68,0.5)] border-[2px] border-[#F2F2F2] text-[#F2F2F2] font-semibold'
                        : 'bg-transparent border-[0.5px] border-[rgba(242,242,242,0.5)] text-[#F2F2F2] font-normal'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Text Answer Footer */}
      {current?.type === 'text' && (
        <div className="w-full bg-black px-6 py-4 max-w-[34.375rem] rounded-t-3xl -mt-4 z-10">
          <div className="flex items-center gap-2">
            <textarea
              ref={textareaRef}
              rows={1}
              className="bg-transparent text-white text-[1rem] placeholder-white/60 w-full outline-none resize-none overflow-y-auto scrollbar-hide max-h-[6rem]"
              placeholder="Écrire un message ..."
              value={textareaValue}
              onChange={(e) => {
                setTextareaValue(e.target.value);
                const textarea = textareaRef.current;
                if (textarea) {
                  textarea.style.height = 'auto';
                  textarea.style.height = `${Math.min(textarea.scrollHeight, 96)}px`;
                }
              }}
            />
            <button
              onClick={handleSendTextAnswer}
              className="bg-white text-black rounded-full font-semibold p-4"
            >
              <img src={sendIcon} alt="envoyer" />
            </button>
          </div>
        </div>
      )}

      {/* Image Upload */}
      {current?.type === 'image' && (
        <div className="w-full bg-[#252525] px-6 py-4 max-w-[34.375rem] rounded-t-3xl -mt-4 z-10">
          <div className="flex flex-col gap-3">
            <label
              htmlFor="image-upload"
              className="w-full flex items-center justify-center gap-2 py-3 text-white border border-white rounded-full cursor-pointer"
            >
              <img src={uploadImageIcon} alt="" />
              Ajouter des images
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                const field = current.field;
                setAnswers((prev) => ({ ...prev, [field]: files }));
                setChatHistory((prev) => [
                  ...prev,
                  { text: files, fromUser: true },
                ]);
                restoreFollowing();
                advanceToNextQuestion(currentQuestionIndex + 1);
              }}
            />
            <button
              onClick={() => advanceToNextQuestion(currentQuestionIndex + 1)}
              className="w-full py-3 bg-[#f2f2f2] text-black font-semibold rounded-full cursor-pointer"
            >
              Continuer
            </button>
          </div>
        </div>
      )}

      {/* Options Footer */}
      {current?.type === 'options' && (
        <div className="w-full bg-[#252525] px-6 py-4 max-w-[34.375rem] rounded-t-3xl -mt-4 z-10">
          <div className="flex flex-col gap-3">
            <button
              disabled={!selectedOption}
              onClick={() => {
                const field = current.field;
                const finalAnswers = { ...answers, [field]: selectedOption };
                setAnswers(finalAnswers);
                setChatHistory((prev) => [
                  ...prev,
                  { text: selectedOption, fromUser: true },
                ]);
                restoreFollowing();
                setSelectedOption(null);
                const isLast = currentQuestionIndex === questions.length - 1;
                if (isLast) {
                  handleSubmitPersonnalProject?.(finalAnswers);
                  setFormComplete(true);
                } else {
                  advanceToNextQuestion(currentQuestionIndex + 1);
                }
              }}
              className={`px-6 py-3 rounded-full font-semibold ${
                selectedOption
                  ? 'bg-white text-black'
                  : 'bg-[#b0b0b0] text-[#272727] cursor-not-allowed'
              }`}
            >
              {currentQuestionIndex === questions.length - 1
                ? 'Terminer et envoyer ma demande'
                : 'Continuer'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersoProjectModal;
