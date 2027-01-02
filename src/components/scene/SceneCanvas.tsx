import { Canvas, useFrame } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { useRef } from "react";
import type { MutableRefObject } from "react";
import WaterSurface from "@/components/scene/WaterSurface";
import CameraRig from "@/components/scene/CameraRig";
import PetalField from "@/components/scene/PetalField";
import LightMotes from "@/components/scene/LightMotes";
// Morphing centerpiece hidden pending redesign — restore this import with the block below.
// import Centerpiece from "@/components/scene/Centerpiece";
import PostFX from "@/components/scene/PostFX";
import {
  CAMERA_START,
  DESKTOP_TIER,
  MOBILE_TIER,
} from "@/lib/scene/scene-config";

interface SceneCanvasProps {
  ripples: MutableRefObject<Float32Array>;
  progress: MutableRefObject<number>;
  startTime: MutableRefObject<number>;
  /** Pause the render loop when the tab is hidden. */
  visible: boolean;
  /** Mobile viewport → lighter tier (fewer particles, DoF off, lower DPR cap). */
  mobile: boolean;
  /** Render the morphing petal centerpiece (landing page only). */
  centerpiece: boolean;
  /** Fired when the centerpiece morph settles into a new beat. */
  onBeat: (beat: number) => void;
  /** Fired once the first frames are on screen, so the scene can fade in. */
  onReady: () => void;
}

/** Waits for the second frame: by then the first, slowest one has been drawn. */
const ReadySignal = ({ onReady }: Pick<SceneCanvasProps, "onReady">) => {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onReady();
  });
  return null;
};

/**
 * The R3F <Canvas> layer, lazy-loaded so three/fiber stay out of the eager bundle.
 * `linear flat` keeps colour output matching the old ogl pass for the water.
 * CameraRig sinks the camera as scroll progresses (it rests at the surface when
 * progress stays 0, e.g. ambient pages); PetalField and LightMotes drift
 * perpetually; PostFX adds soft bloom / vignette / DoF. All scene materials are
 * custom ShaderMaterials, so no lights are needed.
 */
const SceneCanvas = ({
  ripples,
  progress,
  startTime,
  visible,
  mobile,
  centerpiece,
  onBeat,
  onReady,
}: SceneCanvasProps) => {
  const tier = mobile ? MOBILE_TIER : DESKTOP_TIER;

  return (
    <Canvas
      className="h-full w-full"
      frameloop={visible ? "always" : "never"}
      dpr={[1, tier.dprMax]}
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [...CAMERA_START], fov: 50 }}
      performance={{ min: 0.5 }}
      linear
      flat
    >
      <ReadySignal onReady={onReady} />
      <AdaptiveDpr pixelated />
      <CameraRig progress={progress} />
      <WaterSurface ripples={ripples} progress={progress} startTime={startTime} />
      <PetalField count={tier.petals} />
      <LightMotes count={tier.motes} />
      {/* Morphing centerpiece hidden pending redesign. Restore by uncommenting the
          import above and this block (props `centerpiece`/`onBeat` are still passed in).
      {centerpiece && (
        <Centerpiece count={tier.centerpiece} progress={progress} onBeat={onBeat} />
      )} */}
      <PostFX dof={tier.dof} />
    </Canvas>
  );
};

export default SceneCanvas;
