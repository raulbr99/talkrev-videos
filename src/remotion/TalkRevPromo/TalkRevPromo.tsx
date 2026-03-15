import { fontFamily, loadFont } from "@remotion/google-fonts/Inter";
import {
  AbsoluteFill,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";

loadFont("normal", {
  subsets: ["latin"],
  weights: ["400", "700"],
});

const TALKREV_BLUE = "#0066FF";
const BACKGROUND = "#0A0A0A";

const Typewriter: React.FC<{
  text: string;
  charFrames?: number;
}> = ({ text, charFrames = 2 }) => {
  const frame = useCurrentFrame();
  const typedChars = Math.min(text.length, Math.floor(frame / charFrames));
  const typedText = text.slice(0, typedChars);

  const cursorOpacity = interpolate(
    frame % 16,
    [0, 8, 16],
    [1, 0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <span>
      {typedText}
      <span style={{ opacity: cursorOpacity }}>|</span>
    </span>
  );
};

export const TalkRevPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing (15 segundos = 450 frames a 30fps)
  const introEnd = 4 * fps; // 0-4s: Intro con logo
  const textStart = 3.5 * fps; // 3.5s: Empieza typewriter
  const textEnd = 11 * fps; // 11s: Termina texto
  const outroStart = 11 * fps; // 11s: Empieza outro

  // Logo spring animation
  const logoScale = spring({
    fps,
    frame,
    config: {
      damping: 12,
      stiffness: 100,
    },
    durationInFrames: 30,
  });

  const logoOpacity = interpolate(
    frame,
    [introEnd - 15, introEnd],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Outro URL animation
  const outroProgress = spring({
    fps,
    frame: frame - outroStart,
    config: {
      damping: 15,
      stiffness: 80,
    },
    durationInFrames: 30,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BACKGROUND,
        fontFamily,
      }}
    >
      {/* Intro - Logo */}
      <Sequence durationInFrames={introEnd}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity: logoOpacity,
          }}
        >
          <div
            style={{
              transform: `scale(${logoScale})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                fontSize: 80,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              Talk<span style={{ color: TALKREV_BLUE }}>Rev</span>
              <span style={{ color: "#FFFFFF" }}>.ai</span>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Main text - Typewriter */}
      <Sequence from={textStart} durationInFrames={textEnd - textStart}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: 80,
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#FFFFFF",
              textAlign: "center",
              lineHeight: 1.3,
              maxWidth: 900,
            }}
          >
            <Typewriter
              text="AI-powered parts sourcing for truck repair shops"
              charFrames={3}
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Outro - URL */}
      <Sequence from={outroStart}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              transform: `translateY(${interpolate(outroProgress, [0, 1], [50, 0])}px)`,
              opacity: outroProgress,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              Talk<span style={{ color: TALKREV_BLUE }}>Rev</span>.ai
            </div>
            <div
              style={{
                fontSize: 28,
                color: "#A0A0A0",
                letterSpacing: "0.1em",
              }}
            >
              talkrev.ai
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
