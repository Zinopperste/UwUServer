import { VideoContainer } from '../components/VideoContainer.jsx';

export default function Home() {
  return (
    <div className="home-page">
      <div className="main-video-container">
        <VideoContainer />
        <VideoContainer />
        <VideoContainer />
      </div>
    </div>
  );
}
