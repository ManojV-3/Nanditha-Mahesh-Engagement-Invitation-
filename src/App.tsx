import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useAudio } from './hooks/useAudio';
import { GoldDefs } from './components/Ornaments';
import OpeningEnvelope from './components/OpeningEnvelope';
import HeroSection from './components/HeroSection';
import CountdownTimer from './components/CountdownTimer';
import InvitationMessage from './components/InvitationMessage';
import EventDetails from './components/EventDetails';
import PhotoGallery from './components/PhotoGallery';
import LocationMap from './components/LocationMap';
import ClosingSection from './components/ClosingSection';
import MusicPlayer from './components/MusicPlayer';

const INTRO_KEY = 'invite-intro-seen';

function introAlreadySeen(): boolean {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const audio = useAudio();
  const [introDone, setIntroDone] = useState(introAlreadySeen);

  const finishIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* ignore */
    }
    setIntroDone(true);
    window.scrollTo(0, 0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <GoldDefs />
      {!introDone && <OpeningEnvelope onBegin={audio.play} onFinish={finishIntro} />}
      {introDone && (
        <>
          <main>
            <HeroSection />
            <CountdownTimer />
            <InvitationMessage />
            <EventDetails />
            <PhotoGallery />
            <LocationMap />
            <ClosingSection />
          </main>
          <MusicPlayer audio={audio} />
        </>
      )}
    </MotionConfig>
  );
}
