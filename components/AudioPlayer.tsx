import React, { useState, useEffect, useRef } from 'react';
import { Prayer } from '../types';
import { PlayIcon, PauseIcon, NextIcon, PreviousIcon } from './AudioIcons';

interface AudioPlayerProps {
    track: Prayer;
    isPlaying: boolean;
    onPlayPause: () => void;
    onNext: () => void;
    onPrev: () => void;
    audioRef: React.RefObject<HTMLAudioElement>;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ track, isPlaying, onPlayPause, onNext, onPrev, audioRef }) => {
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState('0:00');
    const progressBarRef = useRef<HTMLInputElement>(null);

    const formatTime = (seconds: number) => {
        const floorSeconds = Math.floor(seconds);
        const min = Math.floor(floorSeconds / 60);
        const sec = floorSeconds % 60;
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            setCurrentTime(formatTime(audio.currentTime));
            const newProgress = (audio.currentTime / audio.duration) * 100;
            setProgress(newProgress);
        };
        
        audio.addEventListener('timeupdate', updateProgress);

        return () => {
            audio.removeEventListener('timeupdate', updateProgress);
        };
    }, [audioRef]);

    useEffect(() => {
        if (progressBarRef.current) {
            progressBarRef.current.style.setProperty('--progress', `${progress}%`);
        }
    }, [progress]);

    const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const audio = audioRef.current;
        if (audio) {
            const newTime = (Number(e.target.value) / 100) * audio.duration;
            audio.currentTime = newTime;
        }
    };
    
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 animate-fadeIn">
            <style>{`
                input[type=range].audio-progress {
                    -webkit-appearance: none;
                    appearance: none;
                    background: transparent;
                    cursor: pointer;
                    width: 100%;
                }
                input[type=range].audio-progress::-webkit-slider-runnable-track {
                    background-color: rgba(111, 110, 107, 0.2);
                    height: 0.25rem;
                    border-radius: 0.5rem;
                }
                input[type=range].audio-progress::-moz-range-track {
                   background-color: rgba(111, 110, 107, 0.2);
                    height: 0.25rem;
                    border-radius: 0.5rem;
                }
                input[type=range].audio-progress::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    margin-top: -6px;
                    background-color: #6F6E6B;
                    height: 1rem;
                    width: 1rem;
                    border-radius: 50%;
                    transition: background-color 0.2s;
                }
                input[type=range].audio-progress:hover::-webkit-slider-thumb {
                    background-color: #7A2E2A;
                }
                 input[type=range].audio-progress::-moz-range-thumb {
                    border: none;
                    border-radius: 50%;
                    background-color: #6F6E6B;
                    height: 1rem;
                    width: 1rem;
                     transition: background-color 0.2s;
                }
                input[type=range].audio-progress:hover::-moz-range-thumb {
                     background-color: #7A2E2A;
                }
            `}</style>
            <div className="bg-creme-orante/90 backdrop-blur-lg border-t border-dourado-suave/50 shadow-2xl p-3 sm:p-4">
                <div className="max-w-5xl mx-auto grid grid-cols-3 items-center gap-4">
                    {/* Track Info */}
                    <div className="flex items-center space-x-3">
                        <img src={track.cover} alt={track.title} className="w-12 h-12 object-cover rounded-md shadow-sm" />
                        <div className="hidden sm:block">
                            <p className="font-semibold text-bordo-icone text-sm truncate">{track.title}</p>
                            <p className="text-cinza-rosario text-xs">Orações Guiadas</p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col items-center">
                        <div className="flex items-center space-x-4">
                             <button onClick={onPrev} className="text-cinza-rosario hover:text-bordo-icone transition-colors" aria-label="Faixa anterior">
                                <PreviousIcon className="h-8 w-8" />
                            </button>
                             <button onClick={onPlayPause} className="w-12 h-12 flex items-center justify-center bg-bordo-icone text-white rounded-full shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition" aria-label={isPlaying ? 'Pausar' : 'Tocar'}>
                                {isPlaying ? (
                                    <PauseIcon className="w-7 h-7" />
                                ) : (
                                    <PlayIcon className="w-7 h-7" />
                                )}
                            </button>
                             <button onClick={onNext} className="text-cinza-rosario hover:text-bordo-icone transition-colors" aria-label="Próxima faixa">
                                <NextIcon className="h-8 w-8" />
                            </button>
                        </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="hidden sm:flex items-center space-x-2">
                        <span className="text-xs text-cinza-rosario/80 tabular-nums">{currentTime}</span>
                        <div className="w-full relative h-4 flex items-center">
                             <input
                                type="range"
                                min="0"
                                max="100"
                                value={progress || 0}
                                onChange={handleProgressChange}
                                className="audio-progress w-full h-1"
                                aria-label="Progresso do áudio"
                            />
                        </div>
                        <span className="text-xs text-cinza-rosario/80 tabular-nums">{track.duration}</span>
                    </div>

                </div>
                 {/* Progress Bar for Mobile */}
                 <div className="sm:hidden flex items-center space-x-2 mt-2">
                        <span className="text-xs text-cinza-rosario/80 tabular-nums">{currentTime}</span>
                        <div className="w-full relative h-4 flex items-center">
                             <input
                                type="range"
                                min="0"
                                max="100"
                                value={progress || 0}
                                onChange={handleProgressChange}
                                className="audio-progress w-full h-1"
                                aria-label="Progresso do áudio"
                            />
                        </div>
                        <span className="text-xs text-cinza-rosario/80 tabular-nums">{track.duration}</span>
                    </div>
            </div>
        </div>
    );
};

export default AudioPlayer;