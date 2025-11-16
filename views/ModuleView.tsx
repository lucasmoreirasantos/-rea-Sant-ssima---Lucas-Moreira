
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import AudioPlayer from '../components/AudioPlayer';
import { moduleIcons } from '../data/modules';
import Header from '../components/Header';
import { supabase } from '../services/supabase';
import { Module, Prayer } from '../types';

// --- Module Data ---

const prayers: Prayer[] = [
    {
        id: 1,
        title: 'Mistérios Gozosos (Segundas e Sábados)',
        duration: '30:33',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Misterios-Gozosos.webp',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Guia-1-Misterios-Gozosos-_da-Alegria_-2-1.mp3'
    },
    {
        id: 2,
        title: 'Mistérios Luminosos (Quintas-feiras)',
        duration: '30:00',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Misterios-Luminosos-min.webp',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Guia-4-Misterios-Luminosos-_da-Luz_-2-1.mp3'
    },
    {
        id: 3,
        title: 'Mistérios Dolorosos (Terças e Sextas-feiras)',
        duration: '30:00',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Misterios-Dolorosos-min.webp',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Guia-2-Misterios-Dolorosos-_da-Dor_-1-1.mp3'
    },
    {
        id: 4,
        title: 'Mistérios Gloriosos (Quartas-feiras e Domingos)',
        duration: '30:03',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Misterios-Gloriosos-min.webp',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Guia-3-Misterios-Gloriosos-_da-Gloria_-1-1.mp3'
    }
];

const novenaPrayers: Prayer[] = [
    {
        id: 1, title: 'Dia 1', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/dia%201.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%201).mp3'
    },
    {
        id: 2, title: 'Dia 2', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%202.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%202).mp3'
    },
    {
        id: 3, title: 'Dia 3', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%203.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%203).mp3'
    },
    {
        id: 4, title: 'Dia 4', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%204.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%203).mp3'
    },
    {
        id: 5, title: 'Dia 5', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%205.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%205).mp3'
    },
    {
        id: 6, title: 'Dia 6', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%206.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%206).mp3'
    },
    {
        id: 7, title: 'Dia 7', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%207.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%207).mp3'
    },
    {
        id: 8, title: 'Dia 8', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%208.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%208).mp3'
    },
    {
        id: 9, title: 'Dia 9', duration: '',
        cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Dia%209.png',
        audioSrc: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel%20-%20Nossa%20Senhora%20Desatadora%20dos%20N%C3%B3s(Dia%209).mp3'
    }
];

const mysteryGuides = [
  {
    id: 'gozosos',
    title: 'GUIA DE MEDITAÇÃO: OS MISTÉRIOS GOZOSOS',
    cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/ALEGRIA.png',
    pdfSrc: 'https://drive.google.com/file/d/1SwfsHttttooOv1cUrIIVVAY9Mt54H2Wz/preview',
    downloadLink: '',
    acquireLink: ''
  },
  {
    id: 'luminosos',
    title: 'GUIA DE MEDITAÇÃO: OS MISTÉRIOS LUMINOSOS',
    cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/DA%20LUZ.png',
    pdfSrc: 'https://drive.google.com/file/d/1FmRZ8i6NstwicCvHB2aUv9aMO7m7wWxu/preview',
    downloadLink: '',
    acquireLink: ''
  },
  {
    id: 'dolorosos',
    title: 'GUIA DE MEDITAÇÃO: OS MISTÉRIOS DOLOROSOS',
    cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/DOR.png',
    pdfSrc: 'https://drive.google.com/file/d/1lgAFr75i8jz2wk95ODPeJlsl9Io65Fgr/preview',
    downloadLink: '',
    acquireLink: ''
  },
  {
    id: 'gloriosos',
    title: 'GUIA DE MEDITAÇÃO: OS MISTÉRIOS GLORIOSOS',
    cover: 'https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/GLORIA.png',
    pdfSrc: 'https://drive.google.com/file/d/1zvTSDytNQLtEuhbXMbh8n90bUFn7okIA/preview',
    downloadLink: 'https://drive.usercontent.google.com/u/0/uc?id=1zvTSDytNQLtEuhbXMbh8n90bUFn7okIA&export=download',
    acquireLink: ''
  }
];


// --- Module Content Components ---

const Module1Content: React.FC = React.memo(() => (
  <div className="w-full max-w-5xl mx-auto">
    <div className="bg-white/50 backdrop-blur-lg p-6 sm:p-10 rounded-2xl shadow-lg border border-white/30">
      <div className="relative w-full pt-[75%]">
        <iframe 
          src="https://drive.google.com/file/d/1_kzGnmYYIq9PRZfk9s-sfmFj03ulPmIA/preview" 
          className="absolute top-0 left-0 w-full h-full rounded-lg border-2 border-dourado-suave/50"
          allow="autoplay"
        ></iframe>
      </div>
    </div>
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="https://drive.usercontent.google.com/u/0/uc?id=1_kzGnmYYIq9PRZfk9s-sfmFj03ulPmIA&export=download"
        download="Desafio-21-Dias-Oracao.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto text-center font-semibold text-sm bg-white/70 border border-dourado-suave text-bordo-icone px-6 py-3 rounded-lg hover:bg-white/90 transition-all duration-300 shadow-md">
        Baixar para Imprimir
      </a>
      <button 
        onClick={() => alert('Redirecionando para a página de compra do desafio físico...')}
        className="w-full sm:w-auto font-semibold text-sm bg-bordo-icone text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all duration-300 shadow-lg">
        Adquirir Desafio Físico
      </button>
    </div>
  </div>
));

const Module3HubContent: React.FC = React.memo(() => (
  <div className="w-full max-w-5xl mx-auto">
    <div className="grid grid-cols-2 gap-4 sm:gap-6">
      {mysteryGuides.map((guide) => (
        <Link key={guide.id} to={`/module/3/${guide.id}`} className="block focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bordo-icone rounded-2xl">
          <motion.div 
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px -5px rgba(0, 0, 0, 0.1)" }} 
            className="aspect-[3/4] bg-cover bg-center rounded-2xl shadow-lg transition-shadow"
            style={{ backgroundImage: `url('${guide.cover}')` }}
          />
        </Link>
      ))}
    </div>
  </div>
));

const Module3SubModuleContent: React.FC<{ subModuleId: string }> = React.memo(({ subModuleId }) => {
  const guide = mysteryGuides.find(g => g.id === subModuleId);

  if (!guide) {
    return (
      <div className="text-center bg-white/50 backdrop-blur-lg p-10 rounded-2xl shadow-lg border border-white/30">
        <h2 className="font-subtitle text-2xl text-bordo-icone">Guia não encontrado</h2>
        <p className="mt-2 text-cinza-rosario">O guia que você está tentando acessar não foi encontrado.</p>
        <Link to="/module/3" className="mt-6 inline-block font-semibold text-bordo-icone hover:text-opacity-80 transition">
          Voltar para os guias
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="bg-white/50 backdrop-blur-lg p-2 sm:p-4 rounded-2xl shadow-lg border border-white/30">
        <div className="relative w-full" style={{ paddingTop: '141.42%' }}> {/* A4 paper aspect ratio */}
          <iframe 
            src={guide.pdfSrc}
            className="absolute top-0 left-0 w-full h-full rounded-lg border-2 border-dourado-suave/50"
            allow="autoplay"
            title={guide.title}
          ></iframe>
        </div>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={guide.downloadLink || undefined}
          download
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full sm:w-auto text-center font-semibold text-sm bg-white/70 border border-dourado-suave text-bordo-icone px-6 py-3 rounded-lg hover:bg-white/90 transition-all duration-300 shadow-md ${!guide.downloadLink && 'opacity-50 cursor-not-allowed'}`}
          onClick={(e) => !guide.downloadLink && e.preventDefault()}
        >
          Baixar para Imprimir
        </a>
        <a
          href={guide.acquireLink || undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full sm:w-auto font-semibold text-sm bg-bordo-icone text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all duration-300 shadow-lg ${!guide.acquireLink && 'opacity-50 cursor-not-allowed'}`}
          onClick={(e) => !guide.acquireLink && e.preventDefault()}
        >
          Adquirir Guia Físico
        </a>
      </div>
    </div>
  );
});

const Module4Content: React.FC = React.memo(() => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [showRecommendation, setShowRecommendation] = useState(true);

  const { dayName, recommendedPrayer, recommendationIndex } = useMemo(() => {
      const days = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
      const dayOfWeek = new Date().getDay();
      const dayName = days[dayOfWeek];

      let index;
      switch (dayOfWeek) {
          case 1: case 6: index = 0; break; // Gozosos
          case 4: index = 1; break; // Luminosos
          case 2: case 5: index = 2; break; // Dolorosos
          case 0: case 3: index = 3; break; // Gloriosos
          default: index = 0;
      }
      return { dayName, recommendedPrayer: prayers[index], recommendationIndex: index };
  }, []);

  const currentTrack = currentTrackIndex !== null ? prayers[currentTrackIndex] : null;

  useEffect(() => {
      audioRef.current = new Audio();
      const audio = audioRef.current;
      const handleEnded = () => handleNext();
      audio.addEventListener('ended', handleEnded);

      return () => {
          audio.pause();
          audio.removeEventListener('ended', handleEnded);
      };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const playAudio = async () => {
      try {
        await audio.play();
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error("Audio playback error:", error);
        }
      }
    };

    if (audio.src !== currentTrack.audioSrc) {
      audio.src = currentTrack.audioSrc;
      
      const handleLoadedData = () => {
        if (isPlaying) {
          playAudio();
        }
      };
      
      audio.addEventListener('loadeddata', handleLoadedData);

      return () => {
        audio.removeEventListener('loadeddata', handleLoadedData);
      };
    } else {
      if (isPlaying) {
        playAudio();
      } else {
        audio.pause();
      }
    }
  }, [currentTrack, isPlaying]);

  const handleSelectTrack = (index: number) => {
      setCurrentTrackIndex(index);
      setIsPlaying(true);
  };
  
  const handleListenNow = () => {
      if (recommendationIndex !== null) {
          handleSelectTrack(recommendationIndex);
          setShowRecommendation(false);
      }
  };

  const handlePlayPause = () => {
      if (currentTrackIndex === null) {
           if (recommendationIndex !== null) {
              setCurrentTrackIndex(recommendationIndex);
          } else {
              setCurrentTrackIndex(0);
          }
      }
      setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
      if (currentTrackIndex !== null) {
          const nextIndex = (currentTrackIndex + 1) % prayers.length;
          setCurrentTrackIndex(nextIndex);
          setIsPlaying(true);
      }
  };

  const handlePrev = () => {
      if (currentTrackIndex !== null) {
          const prevIndex = (currentTrackIndex - 1 + prayers.length) % prayers.length;
          setCurrentTrackIndex(prevIndex);
          setIsPlaying(true);
      }
  };

  return (
      <div className="w-full max-w-5xl mx-auto pb-28 sm:pb-24">
          {showRecommendation && recommendedPrayer && (
               <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
                  <div className="bg-creme-orante rounded-2xl shadow-2xl border border-dourado-suave/50 w-full max-w-xs p-6 text-center relative animate-popup">
                      <button 
                          onClick={() => setShowRecommendation(false)} 
                          className="absolute top-3 right-3 text-cinza-rosario/60 hover:text-bordo-icone transition-colors z-10"
                          aria-label="Fechar recomendação"
                      >
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                      </button>
                      
                      <img 
                          src={recommendedPrayer.cover} 
                          alt={`Capa de ${recommendedPrayer.title}`}
                          className="w-full h-40 object-cover rounded-lg mb-5 shadow-lg"
                      />

                      <p className="font-sans text-cinza-rosario text-base mb-1">
                          Hoje é <span className="font-semibold">{dayName}</span>.
                      </p>
                      <p className="font-subtitle text-xl text-bordo-icone mb-5 leading-tight">
                          Sugestão do dia: <br/> <span className="font-bold">{recommendedPrayer.title.split(' (')[0]}</span>.
                      </p>

                      <button 
                          onClick={handleListenNow} 
                          className="w-full bg-bordo-icone text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-opacity-90 transform hover:scale-105 transition-all"
                      >
                          Ouvir Agora
                      </button>
                  </div>
              </div>
          )}
          <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg border border-white/30 overflow-hidden">
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center bg-gradient-to-b from-dourado-suave/20 to-transparent">
                  <img src={prayers[0].cover} alt="Capa da Playlist" className="w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-lg shadow-xl"/>
                  <div className="text-center sm:text-left">
                      <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-bordo-icone/80">Playlist</h3>
                      <h2 className="font-title text-4xl sm:text-5xl text-bordo-icone mt-2">Orações Guiadas</h2>
                      <p className="font-sans text-cinza-rosario mt-3">Os Quatro Mistérios do Santo Rosário.</p>
                  </div>
              </div>
              <div className="p-4 sm:p-6">
              <ul className="space-y-2">
                  {prayers.map((track, index) => (
                  <li
                      key={track.id}
                      onClick={() => handleSelectTrack(index)}
                      className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
                      currentTrackIndex === index ? 'bg-dourado-suave/40' : 'hover:bg-dourado-suave/20'
                      }`}
                      aria-label={`Oração: ${track.title}`}
                  >
                      <div className={`w-8 text-center font-medium tabular-nums ${currentTrackIndex === index ? 'text-bordo-icone' : 'text-cinza-rosario/80'}`}>
                          {currentTrackIndex === index && isPlaying ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto text-bordo-icone animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm1 4a1 1 0 011-1h1a1 1 0 110 2H6a1 1 0 01-1-1zm3 2a1 1 0 100 2h1a1 1 0 100-2H8zm3-2a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1zm3 2a1 1 0 100 2h1a1 1 0 100-2h-1z" />
                              </svg>
                          ) : (
                              index + 1
                          )}
                      </div>
                      <img src={track.cover} alt={track.title} className="w-12 h-12 object-cover rounded-md mx-4"/>
                      <div className="flex-grow">
                      <p className={`font-semibold ${currentTrackIndex === index ? 'text-bordo-icone' : 'text-cinza-rosario'}`}>
                          {track.title}
                      </p>
                      </div>
                      <div className="text-sm text-cinza-rosario/80 mr-4 hidden sm:block">{track.duration}</div>
                  </li>
                  ))}
              </ul>
              </div>
          </div>
           {currentTrack && audioRef.current && (
              <AudioPlayer
                  track={currentTrack}
                  isPlaying={isPlaying}
                  onPlayPause={handlePlayPause}
                  onNext={handleNext}
                  onPrev={handlePrev}
                  audioRef={audioRef}
              />
          )}
      </div>
  );
});

const Module5Content: React.FC = React.memo(() => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = novenaPrayers[currentTrackIndex];

  useEffect(() => {
      audioRef.current = new Audio();
      const audio = audioRef.current;
      const handleEnded = () => handleNext();
      audio.addEventListener('ended', handleEnded);

      return () => {
          audio.pause();
          audio.removeEventListener('ended', handleEnded);
      };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const playAudio = async () => {
      try {
        await audio.play();
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error("Audio playback error:", error);
        }
      }
    };

    if (audio.src !== currentTrack.audioSrc) {
      audio.src = currentTrack.audioSrc;
      
      const handleLoadedData = () => {
        if (isPlaying) {
          playAudio();
        }
      };
      
      audio.addEventListener('loadeddata', handleLoadedData);

      return () => {
        audio.removeEventListener('loadeddata', handleLoadedData);
      };
    } else {
      if (isPlaying) {
        playAudio();
      } else {
        audio.pause();
      }
    }
  }, [currentTrack, isPlaying]);

  const handleSelectTrack = (index: number) => {
      setCurrentTrackIndex(index);
      setIsPlaying(true);
  };
  
  const handlePlayPause = () => {
      setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
      const nextIndex = (currentTrackIndex + 1) % novenaPrayers.length;
      setCurrentTrackIndex(nextIndex);
      setIsPlaying(true);
  };

  const handlePrev = () => {
      const prevIndex = (currentTrackIndex - 1 + novenaPrayers.length) % novenaPrayers.length;
      setCurrentTrackIndex(prevIndex);
      setIsPlaying(true);
  };

  return (
      <div className="w-full max-w-5xl mx-auto pb-28 sm:pb-24">
          <div className="bg-white/50 backdrop-blur-lg rounded-2xl shadow-lg border border-white/30 overflow-hidden">
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center bg-gradient-to-b from-dourado-suave/20 to-transparent">
                  <img src="https://portfolio.odesignermoreira.com.br/wp-content/uploads/2025/11/Novena%20Imbat%C3%ADvel.png" alt="Capa da Novena" className="w-40 h-40 sm:w-48 sm:h-48 object-cover rounded-lg shadow-xl"/>
                  <div className="text-center sm:text-left">
                      <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-bordo-icone/80">Playlist</h3>
                      <h2 className="font-title text-4xl sm:text-5xl text-bordo-icone mt-2">Novena Imbatível</h2>
                      <p className="font-sans text-cinza-rosario mt-3">Nossa Senhora Desatadora dos Nós.</p>
                  </div>
              </div>
              <div className="p-4 sm:p-6">
              <ul className="space-y-2">
                  {novenaPrayers.map((track, index) => (
                  <li
                      key={track.id}
                      onClick={() => handleSelectTrack(index)}
                      className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors duration-200 ${
                      currentTrackIndex === index ? 'bg-dourado-suave/40' : 'hover:bg-dourado-suave/20'
                      }`}
                      aria-label={`Oração: ${track.title}`}
                  >
                      <div className={`w-8 text-center font-medium tabular-nums ${currentTrackIndex === index ? 'text-bordo-icone' : 'text-cinza-rosario/80'}`}>
                          {currentTrackIndex === index && isPlaying ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mx-auto text-bordo-icone animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm1 4a1 1 0 011-1h1a1 1 0 110 2H6a1 1 0 01-1-1zm3 2a1 1 0 100 2h1a1 1 0 100-2H8zm3-2a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1zm3 2a1 1 0 100 2h1a1 1 0 100-2h-1z" />
                              </svg>
                          ) : (
                              index + 1
                          )}
                      </div>
                      <img src={track.cover} alt={track.title} className="w-12 h-12 object-cover rounded-md mx-4"/>
                      <div className="flex-grow">
                      <p className={`font-semibold ${currentTrackIndex === index ? 'text-bordo-icone' : 'text-cinza-rosario'}`}>
                          {track.title}
                      </p>
                      </div>
                      {/* Duration is not displayed as it is not available in the initial data */}
                  </li>
                  ))}
              </ul>
              </div>
          </div>
           {currentTrack && audioRef.current && (
              <AudioPlayer
                  track={currentTrack}
                  isPlaying={isPlaying}
                  onPlayPause={handlePlayPause}
                  onNext={handleNext}
                  onPrev={handlePrev}
                  audioRef={audioRef}
              />
          )}
      </div>
  );
});

const GenericContent: React.FC = React.memo(() => (
  <div className="text-center bg-white/50 backdrop-blur-lg p-10 rounded-2xl shadow-lg border border-white/30">
      <h2 className="font-subtitle text-2xl text-bordo-icone">Conteúdo em Breve</h2>
      <p className="mt-2 text-cinza-rosario">O conteúdo para este módulo está sendo preparado com muito carinho.</p>
  </div>
));


const ModuleView: React.FC = () => {
  const { moduleId, subModuleId } = useParams<{ moduleId: string, subModuleId?: string }>();
  const [module, setModule] = useState<Module | null | undefined>(undefined); // undefined: loading, null: not found

  useEffect(() => {
    const fetchModuleData = async () => {
      if (!moduleId) {
        setModule(null);
        return;
      }

      const id = parseInt(moduleId, 10);
      if (isNaN(id)) {
        setModule(null);
        return;
      }

      const { data, error } = await supabase
        .from('modules')
        .select('*')
        .eq('id', id)
        .single(); // Use .single() to get one object or null

      if (error || !data) {
        console.error("Error fetching module:", error);
        setModule(null); // Module not found
      } else {
        if (data.id === 5) {
          data.title = "Novena Imbatível";
          data.description = "Uma jornada de 9 dias de oração para alcançar graças especiais.";
        }

        const moduleWithIcon: Module = {
          ...data,
          description: data.description || '',
          icon: moduleIcons[data.id] || null,
        };
        setModule(moduleWithIcon);
      }
    };

    fetchModuleData();
  }, [moduleId]);

  const currentSubModule = useMemo(() => {
    if (moduleId === '3' && subModuleId) {
      return mysteryGuides.find(g => g.id === subModuleId);
    }
    return null;
  }, [moduleId, subModuleId]);

  const Content = useMemo(() => {
    if (module === undefined) return null; // Still loading
    if (module === null) return null; // Not found

    if (module.id === 3) {
      return subModuleId ? <Module3SubModuleContent subModuleId={subModuleId} /> : <Module3HubContent />;
    }

    switch (module.id) {
      case 1: return <Module1Content />;
      case 4: return <Module4Content />;
      case 5: return <Module5Content />;
      default: return <GenericContent />;
    }
  }, [module, subModuleId]);

  if (module === undefined) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-creme-orante">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-bordo-icone"></div>
      </div>
    );
  }
  
  if (!module) {
    return (
      <AnimatedPage>
        <Header />
        <div className="flex flex-col items-center justify-center min-h-screen bg-creme-orante text-cinza-rosario pt-24">
          <h1 className="font-title text-4xl text-bordo-icone mb-4">Módulo não encontrado</h1>
          <Link to="/dashboard" className="font-semibold text-bordo-icone hover:text-opacity-80 transition">
            Voltar ao Painel
          </Link>
        </div>
      </AnimatedPage>
    );
  }

  const pageTitle = currentSubModule ? currentSubModule.title : module.title;
  const pageDescription = currentSubModule 
    ? '' 
    : (module.id === 3 ? "4 Guias de Meditação para uma Oração Profunda" : module.description);
  
  const backLink = (moduleId === '3' && subModuleId) ? `/module/3` : `/dashboard`;
  const backLinkText = (moduleId === '3' && subModuleId) ? `Voltar para "O Poder dos Mistérios"` : `Voltar ao Painel`;

  return (
    <AnimatedPage>
        <Header />
        <div className="min-h-screen bg-creme-orante text-cinza-rosario font-sans">
            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
                <div className="mb-8">
                    <Link to={backLink} className="inline-flex items-center font-semibold text-sm text-bordo-icone hover:text-opacity-80 transition-all mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {backLinkText}
                    </Link>
                    <div className="text-center">
                        <h1 className="font-title text-4xl text-bordo-icone">{pageTitle}</h1>
                        {pageDescription && <p className="font-subtitle text-lg text-dourado-suave mt-1">{pageDescription}</p>}
                    </div>
                </div>
                
                {Content}
            </main>
        </div>
    </AnimatedPage>
  );
};

export default ModuleView;
