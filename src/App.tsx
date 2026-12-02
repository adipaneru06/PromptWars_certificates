import { useState } from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { GeneratorPage } from './components/GeneratorPage';
import { ReadyView } from './components/ReadyView';
import { isRegisteredParticipant } from './data/participants';
import { renderCertificate } from './lib/renderCertificate';

type ViewState = 'generator' | 'ready';

interface GeneratedCredential {
  name: string;
  canvas: HTMLCanvasElement;
}

const MIN_LOADING_DELAY_MS = 600;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function App() {
  const [view, setView] = useState<ViewState>('generator');
  const [lastSubmittedName, setLastSubmittedName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [credential, setCredential] = useState<GeneratedCredential | null>(null);

  const handleGenerate = async (normalizedName: string) => {
    if (!isRegisteredParticipant(normalizedName)) {
      setGenerationError('You have not participated in the event.');
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);
    setLastSubmittedName(normalizedName);

    try {
      const [canvas] = await Promise.all([
        renderCertificate(normalizedName),
        sleep(MIN_LOADING_DELAY_MS),
      ]);

      setCredential({
        name: normalizedName,
        canvas,
      });
      setView('ready');
    } catch (err) {
      setGenerationError(
        err instanceof Error
          ? err.message
          : 'Unable to generate certificate. Please try again.',
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBackToGenerator = () => {
    setView('generator');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1e1e1e] text-on-surface relative overflow-x-hidden">
      <AmbientBackdrop />
      <AppHeader onLogoClick={view === 'ready' ? handleBackToGenerator : undefined} />

      <main className="relative z-10 w-full flex-1 pt-space-sm pb-space-lg flex flex-col justify-center max-w-7xl mx-auto px-margin-mobile lg:px-margin">
        <div key={view} className="animate-view-enter w-full">
          {view === 'ready' && credential ? (
            <ReadyView
              participantName={credential.name}
              canvas={credential.canvas}
              onChangeName={handleBackToGenerator}
            />
          ) : (
            <GeneratorPage
              initialName={lastSubmittedName}
              isGenerating={isGenerating}
              generationError={generationError}
              onGenerate={handleGenerate}
            />
          )}
        </div>
      </main>

      <AppFooter />
    </div>
  );
}

export default App;
