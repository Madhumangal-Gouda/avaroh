import ErrorBoundary from "@/components/ui/ErrorBoundary";
import SangeetGuruApp from "@/components/SangeetGuruApp";

export default function Home() {
  return (
    <ErrorBoundary>
      <SangeetGuruApp />
    </ErrorBoundary>
  );
}
