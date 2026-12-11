import { useId } from 'react';

const TILE_PALETTES = {
  happy: { bg1: '#8D7EFF', bg2: '#5B45D6', bg3: '#2E1C7A', aura: '#C3B8FF', rim: '#D7CEFF' },
  grateful: { bg1: '#E18BFF', bg2: '#983EE0', bg3: '#4A127E', aura: '#FFA8F5', rim: '#F2C6FF' },
  calm: { bg1: '#9EA4FF', bg2: '#6A4CE0', bg3: '#311A80', aura: '#C7CAFF', rim: '#DDD8FF' },
  loved: { bg1: '#FF86DB', bg2: '#C92BB3', bg3: '#630E6B', aura: '#FFB3EE', rim: '#FFD1F6' },
  hopeful: { bg1: '#C77DFF', bg2: '#7A28CC', bg3: '#360B72', aura: '#F0B6FF', rim: '#ECC7FF' },
  reflective: { bg1: '#9D7BFF', bg2: '#6330D6', bg3: '#28106E', aura: '#C7B0FF', rim: '#DFD2FF' },
  sorry: { bg1: '#F48CEB', bg2: '#AC33B5', bg3: '#4F0D64', aura: '#FDB8F8', rim: '#F9CEF8' },
  proud: { bg1: '#C574FF', bg2: '#7C26D1', bg3: '#350D75', aura: '#E4A8FF', rim: '#ECC8FF' },
  anxious: { bg1: '#C985FF', bg2: '#7E35BF', bg3: '#3A116B', aura: '#E3B8FF', rim: '#EBD1FF' },
  tired: { bg1: '#8C80E8', bg2: '#5440AE', bg3: '#251763', aura: '#B8B0F8', rim: '#D3CEFF' },
  joyful: { bg1: '#EC82FF', bg2: '#A832D6', bg3: '#4F0F78', aura: '#FFB2FA', rim: '#F6CCFF' },
  thankful: { bg1: '#DF80F7', bg2: '#9D2EC4', bg3: '#4D0F6E', aura: '#FFB3E9', rim: '#F5C9F8' },
};

function renderCharacter(id, prefix) {
  const bodyFill = `url(#${prefix}-body)`;
  const rimStroke = `url(#${prefix}-rim)`;
  const heartFill = `url(#${prefix}-heart)`;

  switch (id) {
    case 'happy':
      return (
        <>
          <g className="emo-head">
            {/* Soft neck/torso shadow */}
            <ellipse cx="50" cy="90" rx="22" ry="12" fill={bodyFill} opacity="0.72" />
            {/* Cat-eared joyful silhouette */}
            <path
              d="M22,58 C20,42 24,33 27,23 C30,17 37,22 41,28 C46,26 54,26 59,28 C63,22 70,17 73,23 C76,33 80,42 78,58 C77,72 67,79 50,79 C33,79 23,72 22,58 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            {/* Glossy forehead highlight */}
            <ellipse cx="44" cy="36" rx="14" ry="5" fill="#FFFFFF" opacity="0.11" />
            {/* Expressive blinking oval white eyes */}
            <g className="emo-eyes">
              <ellipse cx="40" cy="52" rx="4.4" ry="8.4" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <ellipse cx="58" cy="52" rx="4.4" ry="8.4" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Energetic burst lines */}
          <g className="emo-accent" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round">
            <line x1="72" y1="22" x2="77" y2="14" />
            <line x1="79" y1="29" x2="87" y2="25" />
            <line x1="80" y1="38" x2="87" y2="39" />
          </g>
        </>
      );

    case 'grateful':
      return (
        <>
          <g className="emo-head">
            {/* Wavy rounded silhouette */}
            <path
              d="M19,108 C20,82 22,74 25,68 C17,64 17,54 24,50 C25,33 35,21 50,21 C65,21 75,33 76,50 C83,54 83,64 75,68 C78,74 80,82 81,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="45" cy="31" rx="13" ry="4.5" fill="#FFFFFF" opacity="0.1" />
            {/* Warm happy arc eyes */}
            <g className="emo-eyes" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round">
              <path d="M33,49 Q39,42 45,49" filter={`url(#${prefix}-eyeglow)`} />
              <path d="M55,49 Q61,42 67,49" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Cradling glowing heart with cute paws */}
          <g className="emo-heart">
            <path
              d="M50,82 C50,82 35,72 35,62 C35,56.5 39.5,53 44.5,53 C47.3,53 49.2,54.5 50,56.2 C50.8,54.5 52.7,53 55.5,53 C60.5,53 65,56.5 65,62 C65,72 50,82 50,82 Z"
              fill={heartFill}
              filter={`url(#${prefix}-heartglow)`}
            />
            <ellipse cx="36" cy="68" rx="6.5" ry="5.5" fill={bodyFill} stroke={rimStroke} strokeWidth="0.9" />
            <ellipse cx="64" cy="68" rx="6.5" ry="5.5" fill={bodyFill} stroke={rimStroke} strokeWidth="0.9" />
          </g>
          {/* Floating mini hearts */}
          <g className="emo-accent">
            <path
              d="M78,34 C78,34 71,29 71,24.5 C71,22 73,20.5 75.2,20.5 C76.6,20.5 77.5,21.2 78,22 C78.5,21.2 79.4,20.5 80.8,20.5 C83,20.5 85,22 85,24.5 C85,29 78,34 78,34 Z"
              fill="#FFC4F3"
            />
            <path
              d="M86,46 C86,46 82,43 82,40.2 C82,38.7 83.2,37.8 84.5,37.8 C85.3,37.8 85.8,38.2 86,38.7 C86.2,38.2 86.7,37.8 87.5,37.8 C88.8,37.8 90,38.7 90,40.2 C90,43 86,46 86,46 Z"
              fill="#FFDDF8"
              opacity="0.9"
            />
          </g>
        </>
      );

    case 'calm':
      return (
        <>
          <g className="emo-head">
            {/* Smooth rounded breathing silhouette */}
            <path
              d="M17,108 C17,76 22,63 26,56 C27,37 37,26 50,26 C63,26 73,37 74,56 C78,63 83,76 83,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="44" cy="36" rx="14" ry="5" fill="#FFFFFF" opacity="0.1" />
            {/* Peaceful half-lidded sleepy eyes */}
            <g className="emo-eyes">
              <path d="M32,53 Q39,57 46,52 Q40,60 32,53 Z" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <path d="M54,52 Q61,57 68,53 Q60,60 54,52 Z" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Floating Zzz */}
          <g className="emo-accent" fill="#FFFFFF">
            <path d="M71,21 L82,21 L72,33 L83,33" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M81,13 L89,13 L82,21 L89,21" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.88" />
          </g>
        </>
      );

    case 'loved':
      return (
        <>
          <g className="emo-head">
            {/* Cat-eared affectionate silhouette */}
            <path
              d="M20,108 C21,82 23,72 26,65 C25,52 25,41 28,27 C30,19 37,23 42,30 C46,28 54,28 58,30 C63,23 70,19 72,27 C75,41 75,52 74,65 C77,72 79,82 80,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="45" cy="37" rx="13" ry="4.5" fill="#FFFFFF" opacity="0.1" />
            {/* Warm bright oval eyes */}
            <g className="emo-eyes">
              <ellipse cx="41" cy="50" rx="4" ry="7.6" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <ellipse cx="57" cy="50" rx="4" ry="7.6" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Hugging radiant pink heart */}
          <g className="emo-heart">
            <path
              d="M50,86 C50,86 33,75 33,64 C33,58 38,54 43.5,54 C46.8,54 49,55.8 50,57.8 C51,55.8 53.2,54 56.5,54 C62,54 67,58 67,64 C67,75 50,86 50,86 Z"
              fill={heartFill}
              filter={`url(#${prefix}-heartglow)`}
            />
            <ellipse cx="34" cy="70" rx="6.5" ry="5" fill={bodyFill} stroke={rimStroke} strokeWidth="0.9" />
            <ellipse cx="66" cy="70" rx="6.5" ry="5" fill={bodyFill} stroke={rimStroke} strokeWidth="0.9" />
          </g>
          {/* Floating side hearts */}
          <g className="emo-accent">
            <path
              d="M80,31 C80,31 74,26.5 74,22.5 C74,20.2 75.8,18.8 77.7,18.8 C78.9,18.8 79.6,19.4 80,20.2 C80.4,19.4 81.1,18.8 82.3,18.8 C84.2,18.8 86,20.2 86,22.5 C86,26.5 80,31 80,31 Z"
              fill="#FFC7F5"
            />
            <path
              d="M21,76 C21,76 15.5,72 15.5,68.5 C15.5,66.4 17.1,65.2 18.8,65.2 C19.9,65.2 20.6,65.7 21,66.4 C21.4,65.7 22.1,65.2 23.2,65.2 C24.9,65.2 26.5,66.4 26.5,68.5 C26.5,72 21,76 21,76 Z"
              fill="#FFDDF8"
              opacity="0.92"
            />
          </g>
        </>
      );

    case 'hopeful':
      return (
        <>
          <g className="emo-head">
            {/* Soft rounded upward-gazing silhouette */}
            <path
              d="M19,108 C20,80 23,67 27,60 C27,40 36,28 50,28 C64,28 73,40 73,60 C77,67 80,80 81,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="46" cy="37" rx="12" ry="4" fill="#FFFFFF" opacity="0.1" />
            {/* Upward-looking hopeful eyes */}
            <g className="emo-eyes">
              <path d="M36,52 C35,44 41,40 46,45 C47,48 45,51 42,51 C40,51 38,51 36,52 Z" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <path d="M52,51 C51,44 57,40 62,45 C63,48 61,51 58,51 C56,51 54,51 52,51 Z" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Glowing tilted halo & bright 4-point star */}
          <g className="emo-accent">
            <ellipse
              cx="50"
              cy="22"
              rx="25"
              ry="7.5"
              transform="rotate(-9 50 22)"
              fill="none"
              stroke="rgba(246, 186, 255, 0.78)"
              strokeWidth="2.2"
            />
            <path
              d="M53,6 L55.5,14.5 L64,17 L55.5,19.5 L53,28 L50.5,19.5 L42,17 L50.5,14.5 Z"
              fill="#FFF4CE"
              filter={`url(#${prefix}-eyeglow)`}
            />
            <circle cx="23" cy="36" r="1.7" fill="#FFFFFF" opacity="0.85" />
            <circle cx="79" cy="41" r="1.5" fill="#FFFFFF" opacity="0.8" />
          </g>
        </>
      );

    case 'reflective':
      return (
        <>
          <g className="emo-head">
            {/* Mysterious side-profile silhouette inspired by ref #4 */}
            <path
              d="M22,108 C23,83 27,73 34,68 C27,61 25,49 29,38 C24,33 21,26 24,20 C29,21 35,25 39,29 C38,22 40,16 45,15 C49,16 51,23 50,30 C61,32 71,41 72,53 C73,61 69,69 62,73 C66,78 69,86 70,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="44" cy="38" rx="9" ry="4" fill="#FFFFFF" opacity="0.09" />
            {/* One expressive white eye with thoughtful pupil */}
            <g className="emo-eyes">
              <ellipse cx="52" cy="47" rx="5.5" ry="7.8" transform="rotate(-12 52 47)" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <circle cx="54.2" cy="45.5" r="1.6" fill="#0B0315" />
            </g>
          </g>
          {/* Floating white question mark */}
          <g className="emo-accent" fill="none" stroke="#FFFFFF" strokeWidth="3.3" strokeLinecap="round">
            <path d="M72,21 C72,15.5 82,15.5 82,21 C82,25 77,26 77,30" />
            <circle cx="77" cy="36.5" r="1.9" fill="#FFFFFF" stroke="none" />
          </g>
        </>
      );

    case 'sorry':
      return (
        <>
          <g className="emo-head">
            {/* Lowered shy silhouette with tucked paws */}
            <path
              d="M17,108 C18,74 22,58 28,48 C34,37 42,34 50,34 C58,34 66,37 72,48 C78,58 82,74 83,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="45" cy="43" rx="13" ry="4.5" fill="#FFFFFF" opacity="0.09" />
            {/* Shy tucked cheek paws */}
            <ellipse cx="31" cy="79" rx="10" ry="9" fill={bodyFill} stroke={rimStroke} strokeWidth="1.1" />
            <ellipse cx="69" cy="79" rx="10" ry="9" fill={bodyFill} stroke={rimStroke} strokeWidth="1.1" />
            {/* Lowered apologetic half-closed eyes */}
            <g className="emo-eyes">
              <path d="M32,59 Q39,63 45,58 Q39,67 32,59 Z" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <path d="M55,58 Q61,63 68,59 Q61,67 55,58 Z" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Little dark-violet worry swirl */}
          <g className="emo-accent">
            <path
              d="M77,24 C79,22 82,24 80,26.5 C78,29 73,27 74,23 C75,18.5 83,18.5 84,24 C85,30 76,33 72,29"
              fill="none"
              stroke="#2A053A"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </g>
        </>
      );

    case 'proud':
      return (
        <>
          <g className="emo-head">
            {/* Confident broad-shouldered cat-eared silhouette */}
            <path
              d="M17,108 C18,82 21,72 25,65 C22,55 24,44 27,31 C29,22 36,26 41,33 C46,31 54,31 59,33 C64,26 71,22 73,31 C76,44 78,55 75,65 C79,72 82,82 83,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <ellipse cx="45" cy="40" rx="13" ry="4.5" fill="#FFFFFF" opacity="0.1" />
            {/* Confident happy arc eyes */}
            <g className="emo-eyes" fill="none" stroke="#FFFFFF" strokeWidth="3.3" strokeLinecap="round">
              <path d="M35,51 Q40.5,45 46,51" filter={`url(#${prefix}-eyeglow)`} />
              <path d="M54,51 Q59.5,45 65,51" filter={`url(#${prefix}-eyeglow)`} />
            </g>
          </g>
          {/* Luminous floating crown + proud sparkles */}
          <g className="emo-accent">
            <path
              d="M39,26 L37,15 L45,20 L50,11 L55,20 L63,15 L61,26 Z"
              fill={heartFill}
              filter={`url(#${prefix}-heartglow)`}
            />
            <line x1="77" y1="33" x2="84" y2="27" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <line x1="80" y1="41" x2="88" y2="41" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="71" cy="21" r="2" fill="#FFE6FA" />
          </g>
        </>
      );

    case 'anxious':
      return (
        <>
          <g className="emo-head">
            <path
              d="M21,108 C22,78 24,65 27,57 C27,37 36,27 50,27 C64,27 73,37 73,57 C76,65 78,78 79,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <g className="emo-eyes">
              <ellipse cx="40" cy="48" rx="4.5" ry="6.6" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <ellipse cx="60" cy="48" rx="4.5" ry="6.6" fill="#FFFFFF" filter={`url(#${prefix}-eyeglow)`} />
              <circle cx="40" cy="49" r="1.7" fill="#120521" />
              <circle cx="60" cy="49" r="1.7" fill="#120521" />
            </g>
            <path d="M40,63 Q45,59 50,63 Q55,67 60,63" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
          </g>
          <g className="emo-accent" stroke="#FFD6FA" strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M77,24 Q81,20 84,24" />
            <path d="M79,30 Q83,26 86,30" opacity="0.75" />
          </g>
        </>
      );

    case 'tired':
      return (
        <>
          <g className="emo-head">
            <path
              d="M17,108 C17,75 22,61 27,54 C28,37 38,29 50,29 C62,29 72,37 73,54 C78,61 83,75 83,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <g className="emo-eyes" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M33,54 Q39,58 45,54" />
              <path d="M55,54 Q61,58 67,54" />
            </g>
          </g>
          <g className="emo-accent">
            <path
              d="M78,16 C73,16 70,20 71,25 C72,29 76,32 81,31 C76,30 74,25 76,20 C76.7,18.2 77.3,17 78,16 Z"
              fill="#F3E5FF"
            />
          </g>
        </>
      );

    case 'joyful':
      return (
        <>
          <g className="emo-head">
            <path
              d="M21,108 C22,80 24,70 27,63 C23,49 23,37 28,24 C31,17 37,22 42,29 C46,27 54,27 58,29 C63,22 69,17 72,24 C77,37 77,49 73,63 C76,70 78,80 79,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <g className="emo-eyes" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round">
              <path d="M34,49 Q40,40 46,49" filter={`url(#${prefix}-eyeglow)`} />
              <path d="M54,49 Q60,40 66,49" filter={`url(#${prefix}-eyeglow)`} />
            </g>
            <path d="M43,58 Q50,65 57,58" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          <g className="emo-accent">
            <path d="M80,15 L81.8,20.2 L87,22 L81.8,23.8 L80,29 L78.2,23.8 L73,22 L78.2,20.2 Z" fill="#FFF2C6" />
            <circle cx="21" cy="24" r="2.2" fill="#FFD1F9" />
          </g>
        </>
      );

    case 'thankful':
    default:
      return (
        <>
          <g className="emo-head">
            <path
              d="M20,108 C21,81 23,71 26,64 C26,41 35,26 50,26 C65,26 74,41 74,64 C77,71 79,81 80,108 Z"
              fill={bodyFill}
              stroke={rimStroke}
              strokeWidth="1.25"
            />
            <g className="emo-eyes" fill="none" stroke="#FFFFFF" strokeWidth="3.3" strokeLinecap="round">
              <path d="M35,48 Q40,42 45,48" />
              <path d="M55,48 Q60,42 65,48" />
            </g>
          </g>
          <g className="emo-heart">
            <path
              d="M50,56 L53.5,63.5 L62,64.5 L55.8,70 L57.4,78.5 L50,74.4 L42.6,78.5 L44.2,70 L38,64.5 L46.5,63.5 Z"
              fill={heartFill}
              filter={`url(#${prefix}-heartglow)`}
            />
          </g>
        </>
      );
  }
}

export default function EmotionIcon({ id, size = 56, interactive = false, active = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const key = TILE_PALETTES[id] ? id : 'happy';
  const pal = TILE_PALETTES[key];
  const prefix = `${uid}-${key}`;

  return (
    <span
      className={`emo-tile emo-${key}${interactive ? ' interactive' : ''}${active ? ' is-active' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--emo-size': `${size}px`, '--emo-aura': pal.aura }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        aria-hidden="true"
        className="emo-svg"
      >
        <defs>
          <clipPath id={`${prefix}-clip`}>
            <rect x="3" y="3" width="94" height="94" rx="22" />
          </clipPath>
          <linearGradient id={`${prefix}-bg`} x1="12%" y1="6%" x2="88%" y2="96%">
            <stop offset="0%" stopColor={pal.bg1} />
            <stop offset="52%" stopColor={pal.bg2} />
            <stop offset="100%" stopColor={pal.bg3} />
          </linearGradient>
          <radialGradient id={`${prefix}-aura`} cx="50%" cy="62%" r="54%">
            <stop offset="0%" stopColor={pal.aura} stopOpacity="0.65" />
            <stop offset="65%" stopColor={pal.bg2} stopOpacity="0.18" />
            <stop offset="100%" stopColor={pal.bg3} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${prefix}-body`} x1="30%" y1="0%" x2="70%" y2="100%">
            <stop offset="0%" stopColor="#1D0B2E" />
            <stop offset="45%" stopColor="#0A0312" />
            <stop offset="100%" stopColor="#040108" />
          </linearGradient>
          <linearGradient id={`${prefix}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={pal.rim} stopOpacity="0.58" />
            <stop offset="60%" stopColor={pal.aura} stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={`${prefix}-shine`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${prefix}-heart`} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFE1FA" />
            <stop offset="52%" stopColor="#FF8AD9" />
            <stop offset="100%" stopColor="#D633A8" />
          </linearGradient>
          <filter id={`${prefix}-eyeglow`} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="0" stdDeviation="1.6" floodColor="#FFFFFF" floodOpacity="0.85" />
          </filter>
          <filter id={`${prefix}-heartglow`} x="-45%" y="-45%" width="190%" height="190%">
            <feDropShadow dx="0" dy="0" stdDeviation="3.4" floodColor="#FF8CE3" floodOpacity="0.92" />
          </filter>
        </defs>

        <g clipPath={`url(#${prefix}-clip)`}>
          {/* Rich glossy squircle gradient background */}
          <rect x="3" y="3" width="94" height="94" rx="22" fill={`url(#${prefix}-bg)`} />
          {/* Backlit radial ambient glow */}
          <rect x="3" y="3" width="94" height="94" rx="22" fill={`url(#${prefix}-aura)`} />
          {/* Top-left 3D glass reflection */}
          <path d="M3,25 C3,11 11,3 25,3 L75,3 C56,12 24,26 3,48 Z" fill={`url(#${prefix}-shine)`} />
          {/* Character silhouette + expressive accents */}
          {renderCharacter(key, prefix)}
          {/* Bottom subtle 3D vignette */}
          <rect x="3" y="82" width="94" height="15" fill="#12021C" opacity="0.28" />
        </g>

        {/* Glossy 3D squircle rim stroke */}
        <rect
          x="3.75"
          y="3.75"
          width="92.5"
          height="92.5"
          rx="21.25"
          fill="none"
          stroke="rgba(255, 255, 255, 0.56)"
          strokeWidth="1.5"
        />
      </svg>
    </span>
  );
}
