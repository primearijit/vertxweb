import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FeaturePoint {
  number: string;
  title: string;
  tagline: string;
  paragraphs: string[];
  howToActivate?: string;
}

const APP_FEATURE_POINTS: FeaturePoint[] = [
  {
    number: '01.',
    title: 'Music Across Platforms',
    tagline: 'Your music world, brought together.',
    paragraphs: [
      'Discover music from platforms like YouTube, Spotify, and Apple Music, all through one unified VertX experience. Spend less time switching between apps and more time finding the songs you love. Search, explore, and enjoy music from different musical worlds without constantly changing your listening destination. Availability depends on the source and supported integrations.',
    ],
  },
  {
    number: '02.',
    title: 'Ad-Free Listening',
    tagline: 'Let the music play. Nothing else.',
    paragraphs: [
      "No intrusive in-app advertisements breaking your favourite moments. Whether you're enjoying a quiet evening, working, travelling, or hosting a gathering, VertX is designed to keep the listening experience focused on what matters most: the music. No unnecessary interruptions. Just your soundtrack, on your terms.",
    ],
  },
  {
    number: '03.',
    title: 'Background & Off-Screen Playback',
    tagline: "Your music doesn't have to stay on your screen.",
    paragraphs: [
      "Keep listening while browsing other apps, replying to messages, locking your phone, or turning off your display. VertX keeps your music playing in the background, so your listening experience doesn't have to stop just because your screen does.",
    ],
  },
  {
    number: '04.',
    title: 'Multi-Platform Music Import',
    tagline: 'Bring your entire music collection with you.',
    paragraphs: [
      "Moving to VertX shouldn't mean leaving your playlists behind. Import supported playlists, albums, and saved tracks from services such as YouTube Music, Spotify, Apple Music, and Last.fm. VertX helps match imported tracks with available sources, making it easier to bring your music collection together in one place. Your favourites, your playlists, your musical history — closer than ever.",
    ],
  },
  {
    number: '05.',
    title: '8D Surround Audio',
    tagline: 'Feel the music move around you.',
    paragraphs: [
      "Transform ordinary listening into an immersive spatial-style experience. VertX's 8D Surround feature adds movement and spatial effects that create the sensation of sound travelling around your head. Put on your headphones, choose a favourite track, and experience familiar music from a different perspective.",
    ],
    howToActivate:
      'Start playing any song, open the three-dot menu on the player screen, and scroll through the available audio features to find 8D Surround. Explore the additional playback enhancements waiting inside.',
  },
  {
    number: '06.',
    title: 'Hi-Res & Lossless Audio',
    tagline: 'Every detail deserves to be heard.',
    paragraphs: [
      'Enjoy music with greater attention to audio quality. VertX supports high-quality playback options, including lossless formats where supported by the source and audio file. Experience the subtle details, textures, and nuances that make your favourite recordings special. With quality selection and audio enhancements, you have more control over how your music sounds.',
    ],
  },
  {
    number: '07.',
    title: 'Premium Liquid Glass Interface',
    tagline: 'A beautiful interface that feels alive.',
    paragraphs: [
      'Meet a music experience inspired by the elegance of translucent glass. VertX features frosted surfaces, soft blur, layered depth, fluid transitions, and expressive animations. Its Liquid Glass design brings a refined visual language to your library, player, navigation, and controls — creating an interface that feels modern without getting in the way of your music.',
    ],
  },
  {
    number: '08.',
    title: 'Google Play Protect Scanning',
    tagline: 'Your music experience, with security in mind.',
    paragraphs: [
      "VertX is built for Android, with security and app integrity in mind. Android's Google Play Protect can scan installed apps and help identify potentially harmful software. Download VertX from its official distribution channels and keep your device's security protections enabled.",
    ],
  },
  {
    number: '09.',
    title: 'Make VertX Yours',
    tagline: 'Your player. Your colours. Your identity.',
    paragraphs: [
      'A music player should feel as personal as the music you listen to. Explore extensive customization options and shape VertX around your style.',
      'Choose from different player layouts and styles, artwork backgrounds, themes, accent colours, fonts, and interface appearances. Personalize the lyrics experience with different lyrics styles and presentation options. Fine-tune the visual details until the entire experience feels unmistakably yours.',
      'From subtle and minimal to expressive and vibrant, VertX gives you room to create your own listening environment.',
    ],
  },
  {
    number: '10.',
    title: 'Listen Together',
    tagline: 'Different places. One shared soundtrack.',
    paragraphs: [
      "Distance shouldn't stop friends from enjoying music together. Listen Together brings people into a shared listening experience, allowing friends in different places to enjoy the same music in sync. Start a shared session, bring your friends along, and turn an ordinary playlist into a shared moment — even when everyone is miles apart.",
    ],
  },
  {
    number: '11.',
    title: 'VertX Wrapped 2026',
    tagline: 'Your year, told through music.',
    paragraphs: [
      'Every song has a memory. Every playlist tells a story. VertX Wrapped 2026 brings your listening journey together in a personalised year-end experience.',
      'Rediscover your most-played songs, favourite artists, top listening moments, and the music that defined your year. Explore your listening habits through visual stories and share the soundtrack of your 2026 with friends.',
      'Because the best way to remember a year might just be through the songs that played throughout it.',
    ],
  },
];

export function AppFeaturesPageSection() {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const allExpanded = expandedItems.length === APP_FEATURE_POINTS.length;

  const toggleItem = (num: string) => {
    setExpandedItems((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedItems([]);
    } else {
      setExpandedItems(APP_FEATURE_POINTS.map((f) => f.number));
    }
  };

  return (
    <section
      id="features"
      className="relative overflow-x-clip bg-[#1E3AF5] dark:bg-[#14249C] text-white py-24 lg:py-32 transition-colors duration-200 scroll-mt-16"
    >
      {/* Subtle ambient electric-cyan radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full opacity-30 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #22D3EE 0%, rgba(30,58,245,0) 70%)',
        }}
      />

      <div className="relative max-w-[1040px] mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-widest text-[#67E8F9] mb-4">
            Features
          </div>

          <h2 className="font-display font-black tracking-[-0.03em] leading-[1.02] text-[clamp(2.35rem,4.8vw,3.85rem)] text-white text-balance mb-5">
            Everything you want from a music player. And more.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl">
            One place for your music, your moments, and your own way of listening.
          </p>
        </div>

        {/* Quiet Metadata & Expand/Collapse All Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 text-xs font-mono text-white/75">
          <span>11 Highlights · Click any title to expand</span>
          <button
            type="button"
            onClick={handleToggleAll}
            className="text-[#67E8F9] hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        {/* Numbered Expandable Feature Points */}
        <div className="border-t border-white/20 divide-y divide-white/20">
          {APP_FEATURE_POINTS.map((feature) => {
            const isOpen = expandedItems.includes(feature.number);
            return (
              <div key={feature.number} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleItem(feature.number)}
                  aria-expanded={isOpen}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 sm:gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <div className="flex items-baseline gap-3.5 sm:gap-5 min-w-0">
                    <span className="font-mono font-semibold text-sm sm:text-base text-[#67E8F9] tabular-nums shrink-0">
                      {feature.number}
                    </span>
                    <span className="font-display font-bold text-lg sm:text-2xl tracking-tight text-white group-hover:text-[#A5F3FC] transition-colors">
                      {feature.title}
                    </span>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-white text-[#1E3AF5] border-white'
                        : 'border-white/30 text-white group-hover:border-white group-hover:bg-white/12'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-7 sm:pb-8 sm:pl-[3.25rem] pr-2 sm:pr-12">
                    <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/18 p-5 sm:p-6 space-y-3.5 max-w-[70ch]">
                      <p className="font-display font-bold text-base sm:text-lg text-[#A5F3FC] leading-snug">
                        {feature.tagline}
                      </p>

                      {feature.paragraphs.map((paragraph, idx) => (
                        <p
                          key={idx}
                          className="text-sm sm:text-base leading-[1.7] text-white/92"
                        >
                          {paragraph}
                        </p>
                      ))}

                      {feature.howToActivate && (
                        <div className="pt-2">
                          <div className="rounded-xl bg-[#090810]/35 border border-white/18 px-4 py-3 text-xs sm:text-sm leading-relaxed text-white/92">
                            <strong className="font-semibold text-[#67E8F9]">
                              How to activate it:
                            </strong>{' '}
                            {feature.howToActivate}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Closing Brand Line */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display font-black tracking-tight text-xl sm:text-2xl text-white">
            VERTX — More than music. It&apos;s your world of sound.
          </p>
          <a
            href="#engineered-audio"
            className="text-xs font-mono font-semibold text-[#67E8F9] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Explore Audio Engine &amp; Live Demos ↓
          </a>
        </div>
      </div>
    </section>
  );
}
