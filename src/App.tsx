import { EnvelopeStage } from './components/EnvelopeStage';

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#F7F4EE] paper-grain text-[#1C1917] flex items-center justify-center px-4 py-8 sm:px-8">
      <div className="print-stage w-full max-w-5xl">
        <EnvelopeStage />
      </div>
    </main>
  );
}
