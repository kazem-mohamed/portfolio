import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';

function App() {
  return (
    <div style={{ overflowX: 'clip', background: '#0C0C0C' }}>
      <HeroSection />
      <MarqueeSection />
    </div>
  );
}

export default App;
