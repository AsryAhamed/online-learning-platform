import { useState } from 'react';
import { HiOutlinePlay, HiOutlinePause, HiOutlineVolumeUp, HiOutlineVolumeOff } from 'react-icons/hi';
import { MdFullscreen, MdSpeed } from 'react-icons/md';

export default function LessonPlayer({ lesson, courseTitle }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  if (!lesson) return null;

  return (
    <div className="relative video-placeholder rounded-xl overflow-hidden aspect-video w-full group">
      {/* Mock Video */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4 border-2 border-white/30">
            <HiOutlinePlay className="text-white text-4xl ml-1" />
          </div>
          <p className="text-white font-semibold text-lg">{lesson.title}</p>
          <p className="text-blue-200 text-sm mt-1">{courseTitle}</p>
          <p className="text-blue-300 text-xs mt-3">Duration: {lesson.duration}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        {/* Progress bar */}
        <div className="w-full h-1 bg-white/30 rounded-full mb-3 cursor-pointer">
          <div className="h-full w-1/3 bg-primary-400 rounded-full relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow" />
          </div>
        </div>
        {/* Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying(!playing)}
              className="p-2 hover:bg-white/20 rounded-lg text-white transition-colors"
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? <HiOutlinePause className="text-xl" /> : <HiOutlinePlay className="text-xl" />}
            </button>
            <button
              onClick={() => setMuted(!muted)}
              className="p-2 hover:bg-white/20 rounded-lg text-white transition-colors"
              aria-label={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? <HiOutlineVolumeOff className="text-xl" /> : <HiOutlineVolumeUp className="text-xl" />}
            </button>
            <span className="text-white text-sm font-medium">1:32 / {lesson.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-white/20 rounded-lg text-white transition-colors flex items-center gap-1 text-sm">
              <MdSpeed /> 1x
            </button>
            <button className="p-2 hover:bg-white/20 rounded-lg text-white transition-colors">
              <MdFullscreen className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}