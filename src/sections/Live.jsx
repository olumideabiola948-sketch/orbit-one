import Headline from '../components/Headline';
import LiveDevice from '../live/LiveDevice';
import RemotePanel from '../remote/RemotePanel';
import '../styles/live.css';
import '../styles/remote.css';

export default function Live() {
  return (
    <section id="live" className="panel live">
      <div className="live__inner">
        <div className="stack">
          <p className="eyebrow" data-reveal>ORBIT LIVE</p>
          <Headline as="h2" text="THE PHONE, BEFORE YOU OWN IT." />
          <p className="body-lg" data-reveal>
            Experience the phone. Use the simulated ORBIT ONE beside this text the way you would a real one.
          </p>
          <ul className="live__hints" data-reveal>
            <li>Swipe up to unlock</li>
            <li>Swipe down from the top centre for notifications</li>
            <li>Swipe down from the top right for Control Centre</li>
            <li>Swipe left or right between home pages</li>
            <li>Swipe up from the bottom edge of an app to go home</li>
          </ul>
          <RemotePanel />
          <p className="xray-note">Simulated software. It runs only on this page and cannot reach any real phone.</p>
        </div>
        <LiveDevice />
      </div>
    </section>
  );
}
