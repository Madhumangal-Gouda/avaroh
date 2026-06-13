import IcmTimeline from "@/components/content/IcmTimeline";
import ComparisonTable from "@/components/content/ComparisonTable";
import SoundWaveDiagram from "@/components/content/SoundWaveDiagram";
import ShrutiChart from "@/components/content/ShrutiChart";
import ThaatChart from "@/components/content/ThaatChart";
import TalaStructure from "@/components/content/TalaStructure";
import IcmHistoryChart from "@/components/content/IcmHistoryChart";
import SwaraKeyboard from "@/components/content/SwaraKeyboard";
import HarmoniumDiagram from "@/components/content/HarmoniumDiagram";
import StaffNotationCompare from "@/components/content/StaffNotationCompare";
import VoiceResonanceDiagram from "@/components/content/VoiceResonanceDiagram";
import VocalWarmupDiagram from "@/components/content/VocalWarmupDiagram";
import AlankarPlayer from "@/components/AlankarPlayer";
import PaltaPlayer from "@/components/PaltaPlayer";
import VoiceExerciseGuide from "@/components/VoiceExerciseGuide";
import EarTrainingModule from "@/components/EarTrainingModule";
import BreathingExercise from "@/components/BreathingExercise";
import RagaCard from "@/components/content/RagaCard";
import TalaBeatChart from "@/components/content/TalaBeatChart";
import TalaPlayer from "@/components/TalaPlayer";
import KhayalStructure from "@/components/content/KhayalStructure";
import OrnamentDrill from "@/components/OrnamentDrill";
import ImprovLab from "@/components/ImprovLab";
import RiyazPlanner from "@/components/RiyazPlanner";
import MonthlyGoals from "@/components/MonthlyGoals";
import PartExams from "@/components/PartExams";
import WorksheetRaga from "@/components/WorksheetRaga";

const ILLUSTRATIONS = {
  "icm-timeline": IcmTimeline,
  "icm-history-chart": IcmHistoryChart,
  "hindustani-carnatic": ComparisonTable,
  "sound-wave": SoundWaveDiagram,
  "shruti-chart": ShrutiChart,
  "thaat-chart": ThaatChart,
  "tala-structure": TalaStructure,
  "swara-keyboard": SwaraKeyboard,
  "harmonium": HarmoniumDiagram,
  "staff-notation": StaffNotationCompare,
  "voice-resonance": VoiceResonanceDiagram,
  "vocal-warmup": VocalWarmupDiagram,
  "khayal-structure": KhayalStructure,
};

const WIDGETS = {
  "alankar-player": AlankarPlayer,
  "palta-player": PaltaPlayer,
  "voice-exercise-guide": VoiceExerciseGuide,
  "ear-training": EarTrainingModule,
  "breathing-exercise": BreathingExercise,
};

const ILLUSTRATION_RE = /^\{\{illustration:([a-z0-9-]+)\}\}$/;
const ILLUSTRATION_PARAM_RE = /^\{\{illustration:([a-z0-9-]+):(.+)\}\}$/;
const WIDGET_RE = /^\{\{widget:([a-z0-9-]+)\}\}$/;
const WIDGET_PARAM_RE = /^\{\{widget:([a-z0-9-]+):(.+)\}\}$/;

/** @param {string} content */
export function formatChapterContent(content) {
  return content.split("\n").map((line, i) => {
    const widgetParamMatch = line.match(WIDGET_PARAM_RE);
    if (widgetParamMatch) {
      const [_, name, param] = widgetParamMatch;
      if (name === "tala-player") return <TalaPlayer key={i} talaId={param} />;
      if (name === "ornament-drill") return <OrnamentDrill key={i} ornamentId={param} />;
      if (name === "improv-lab") return <ImprovLab key={i} mode={param} />;
      if (name === "riyaz-planner") return <RiyazPlanner key={i} />;
      if (name === "monthly-goals") return <MonthlyGoals key={i} />;
      if (name === "part-exams") return <PartExams key={i} />;
      if (name === "worksheet-raga") return <WorksheetRaga key={i} />;
    }
    const widgetMatch = line.match(WIDGET_RE);
    if (widgetMatch) {
      const Component = WIDGETS[widgetMatch[1]];
      if (Component) return <Component key={i} />;
    }
    const illustParamMatch = line.match(ILLUSTRATION_PARAM_RE);
    if (illustParamMatch) {
      if (illustParamMatch[1] === "raga-card") {
        return <RagaCard key={i} name={illustParamMatch[2]} />;
      }
      if (illustParamMatch[1] === "tala-beats") {
        return <TalaBeatChart key={i} id={illustParamMatch[2]} />;
      }
    }
    const illustMatch = line.match(ILLUSTRATION_RE);
    if (illustMatch) {
      const Component = ILLUSTRATIONS[illustMatch[1]];
      if (Component) return <Component key={i} />;
    }
    if (line.startsWith("**") && line.endsWith("**")) {
      return <div key={i} className="heading">{line.replace(/\*\*/g, "")}</div>;
    }
    if (line.startsWith("•")) return <div key={i} className="bullet">◦ {line.slice(1).trim()}</div>;
    if (line === "") return <div key={i} style={{ height: "0.4rem" }} />;
    if (line.startsWith("~~")) {
      return <div key={i} className="line swaralipi">{line.slice(2).trim()}</div>;
    }
    if (line.startsWith("|")) {
      return <div key={i} className="line" style={{ fontFamily: "monospace", fontSize: "0.78rem" }}>{line}</div>;
    }
    if (line.startsWith("> ")) {
      return (
        <div key={i} className="callout">
          {line.slice(2).replace(/\*\*(.*?)\*\*/g, "$1")}
        </div>
      );
    }
    return (
      <div
        key={i}
        className="line lesson-body"
        dangerouslySetInnerHTML={{
          __html: line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>"),
        }}
      />
    );
  });
}
