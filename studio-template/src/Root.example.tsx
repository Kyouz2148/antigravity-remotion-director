import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { TimelineEditorComposition } from "./TimelineEditorComposition";
import {
  FocusZoomFrame,
  FocusZoomFrameDefaults,
  FocusZoomFrameSchema,
} from "./components/presets/FocusZoomFrame";
import {
  LowerThirdMinimal,
  LowerThirdMinimalDefaults,
  LowerThirdMinimalSchema,
} from "./components/presets/LowerThirdMinimal";
import {
  MinimalIntroOutro,
  MinimalIntroOutroDefaults,
  MinimalIntroOutroSchema,
} from "./components/presets/MinimalIntroOutro";
import {
  YouTubeThumbnail,
  YouTubeThumbnailDefaults,
  YouTubeThumbnailSchema,
} from "./components/presets/YouTubeThumbnail";
import timelineData from "./data/timeline.json";
import {
  computeTotalDurationInFrames,
  type TimelineData,
  TimelineSchema,
} from "./data/timelineSchema";

const calculateTimelineMetadata: CalculateTimelineMetadataFunction<TimelineData> = ({
  props,
}) => {
  return {
    durationInFrames: computeTotalDurationInFrames(props),
    fps: props.fps,
    width: props.width,
    height: props.height,
  };
};

export const RemotionRoot: React.FC = () => {
  const defaultTimeline = TimelineSchema.parse(timelineData);

  return (
    <>
      <Composition
        id="TimelineEditor"
        component={TimelineEditorComposition}
        schema={TimelineSchema}
        defaultProps={defaultTimeline}
        calculateMetadata={calculateTimelineMetadata}
        durationInFrames={computeTotalDurationInFrames(defaultTimeline)}
        fps={defaultTimeline.fps}
        width={defaultTimeline.width}
        height={defaultTimeline.height}
      />
      <Composition
        id="YouTubeThumbnail"
        component={YouTubeThumbnail}
        schema={YouTubeThumbnailSchema}
        defaultProps={YouTubeThumbnailDefaults}
        durationInFrames={1}
        fps={60}
        width={1280}
        height={720}
      />
      <Folder name="Elements">
        <Composition
          id="LowerThirdMinimal"
          component={LowerThirdMinimal}
          schema={LowerThirdMinimalSchema}
          defaultProps={LowerThirdMinimalDefaults}
          durationInFrames={180}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="FocusZoomFrame"
          component={FocusZoomFrame}
          schema={FocusZoomFrameSchema}
          defaultProps={FocusZoomFrameDefaults}
          durationInFrames={180}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="MinimalIntroOutro"
          component={MinimalIntroOutro}
          schema={MinimalIntroOutroSchema}
          defaultProps={MinimalIntroOutroDefaults}
          durationInFrames={180}
          fps={60}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
