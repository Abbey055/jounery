import { ArrowUpRight, Play } from 'lucide-react';
import './Videos.css';

const videos = [
  {
    id: 'NfPX2ePttqk',
    title: 'Event Tracking System with Laravel & Supabase',
    description: 'A practical walkthrough of how I built the event tracking system.'
  },
  {
    id: 'UYt_4l9emO4',
    title: 'JobAnalyser – AI-Powered Job Intelligence Engine',
    description: 'A demo of the Android app and how it uses AI to analyse job listings.'
  }
];

function handleThumbnailError(event) {
  const image = event.currentTarget;
  if (image.src.endsWith('/hqdefault.jpg')) {
    image.hidden = true;
    return;
  }

  image.src = image.src.replace('/maxresdefault.jpg', '/hqdefault.jpg');
}

export default function Videos() {
  return (
    <section id="videos" className="videos-section" aria-labelledby="videos-heading">
      <div className="videos-inner">
        <div className="videos-header">
          <div>
            <span className="mb-3 block text-[0.7rem] font-semibold tracking-wider text-[#EFA83C] sm:mb-4 sm:text-sm">
              Tutorials &amp; Builds
            </span>
            <h2 id="videos-heading" className="mb-3 font-serif text-2xl font-bold italic leading-tight text-[#1E1E1E] sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
              Latest <span className="text-[#EFA83C]">Videos</span>
            </h2>
            <p className="text-[0.7rem] leading-relaxed text-gray-500 sm:text-[0.82rem]">
              Project demos and walkthroughs from my YouTube channel.
            </p>
          </div>

          <a
            className="videos-channel"
            href="https://www.youtube.com/channel/UC0Lpz_wUqQGWEAC7FkgTwbQ"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-youtube" aria-hidden="true" />
            YouTube channel
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="videos-grid">
          {videos.map(({ id, title, description }) => (
            <a
              key={id}
              className="video-card"
              href={'https://www.youtube.com/watch?v=' + id}
              target="_blank"
              rel="noopener noreferrer"
              aria-labelledby={'video-title-' + id + ' video-action-' + id}
            >
              <div className="video-card__media">
                <img
                  src={'https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg'}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="1280"
                  height="720"
                  onError={handleThumbnailError}
                />
                <span className="video-card__play" aria-hidden="true">
                  <Play size={23} fill="currentColor" />
                </span>
              </div>

              <div className="video-card__body">
                <h3 id={'video-title-' + id}>{title}</h3>
                <p className="video-card__description">{description}</p>
                <div className="video-card__footer">
                  <span id={'video-action-' + id}>Watch on YouTube</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
