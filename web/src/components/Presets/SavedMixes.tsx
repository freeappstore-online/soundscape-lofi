import React, { useState } from 'react';
import { BookmarkPlus, Play, Pause, Trash2, Bookmark, SlidersHorizontal } from 'lucide-react';
import { CustomMix, SoundChannelState } from '../../types/soundscape';

interface SavedMixesProps {
  customMixes: CustomMix[];
  channels: SoundChannelState[];
  activeMixId: string | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSaveCurrentMix: (name: string) => void;
  onLoadCustomMix: (mix: CustomMix) => void;
  onDeleteCustomMix: (id: string) => void;
  onOpenMixer: () => void;
  accentTextClass: string;
}

export const SavedMixes: React.FC<SavedMixesProps> = ({
  customMixes,
  channels,
  activeMixId,
  isPlaying,
  onTogglePlay,
  onSaveCurrentMix,
  onLoadCustomMix,
  onDeleteCustomMix,
  onOpenMixer,
  accentTextClass
}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const audible = channels.filter(c => c.volume > 0 && !c.muted);
  const nameOf = (id: string) => channels.find(c => c.id === id)?.name ?? id;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Give the mix a name first.');
      return;
    }
    if (audible.length === 0) {
      setError('Nothing is playing in the mixer yet. Turn up at least one channel.');
      return;
    }
    onSaveCurrentMix(trimmed);
    setName('');
    setError(null);
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Save the current mix */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="p-3 sm:p-4 bg-[var(--paper-card)] border border-[var(--line)] rounded-xl sm:rounded-2xl space-y-2.5"
      >
        <label htmlFor="mix-name" className="block text-xs sm:text-sm font-bold text-[var(--ink)]">
          Save the current mix
        </label>
        <p className="text-[11px] sm:text-xs text-[var(--ink-muted)]">
          {audible.length > 0
            ? `${audible.length} channel${audible.length === 1 ? '' : 's'} playing: ${audible.map(c => c.name).join(', ')}`
            : 'No channels are turned up yet.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="mix-name"
            type="text"
            placeholder="e.g. Rainy Study Session"
            value={name}
            onChange={e => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'mix-name-error' : undefined}
            maxLength={60}
            className="flex-1 min-h-[44px] text-sm px-3.5 py-2 bg-[var(--paper-elevated)] border border-[var(--line)] rounded-lg text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          />
          <button
            type="submit"
            className={`min-h-[44px] px-5 py-2 bg-[var(--accent)] ${accentTextClass} font-bold text-sm rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2`}
          >
            <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
            Save mix
          </button>
        </div>
        {error && (
          <p id="mix-name-error" role="alert" className="text-xs text-rose-500 font-semibold">
            {error}
          </p>
        )}
      </form>

      {/* Saved list */}
      {customMixes.length === 0 ? (
        <div className="p-6 sm:p-10 text-center bg-[var(--paper-card)] border border-dashed border-[var(--line)] rounded-xl sm:rounded-2xl space-y-3">
          <Bookmark className="w-8 h-8 mx-auto text-[var(--ink-muted)]" aria-hidden="true" />
          <p className="font-bold text-[var(--ink)]">No saved mixes yet</p>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] max-w-sm mx-auto">
            Build a mix in the Mixer or start from a preset, then come back here to save it.
          </p>
          <button
            type="button"
            onClick={onOpenMixer}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--line)] bg-[var(--paper-elevated)] text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] transition"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            Open the Mixer
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {customMixes.map(mix => {
            const layers = Object.entries(mix.channels).filter(([, v]) => v.volume > 0 && !v.muted);
            const isActive = activeMixId === mix.id;
            const isActivePlaying = isActive && isPlaying;
            return (
              <li
                key={mix.id}
                className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border bg-[var(--paper-card)] flex flex-col gap-2 transition ${
                  isActive ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]' : 'border-[var(--line)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-[var(--ink)] truncate">{mix.name}</p>
                    <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                      Saved {new Date(mix.createdAt).toLocaleDateString()}
                      {isActive && (
                        <span className="text-[var(--accent)] font-semibold">
                          {' · '}{isActivePlaying ? 'Now playing' : 'Paused'}
                        </span>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete "${mix.name}"?`)) onDeleteCustomMix(mix.id);
                    }}
                    className="min-h-[44px] min-w-[44px] -m-2 flex items-center justify-center text-[var(--ink-muted)] hover:text-rose-500 rounded-lg transition"
                    aria-label={`Delete ${mix.name}`}
                    title="Delete mix"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-[11px] sm:text-xs text-[var(--ink-muted)] line-clamp-2">
                  {layers.length > 0 ? layers.map(([id]) => nameOf(id)).join(' · ') : 'Silent mix'}
                </p>
                <button
                  type="button"
                  onClick={() => (isActive ? onTogglePlay() : onLoadCustomMix(mix))}
                  aria-label={isActivePlaying ? `Pause ${mix.name}` : isActive ? `Resume ${mix.name}` : `Load and play ${mix.name}`}
                  className={`mt-auto min-h-[44px] flex items-center justify-center gap-2 rounded-lg text-sm font-bold transition border ${
                    isActivePlaying
                      ? `bg-[var(--accent)] ${accentTextClass} border-[var(--accent)]`
                      : isActive
                      ? 'bg-[var(--paper-elevated)] text-[var(--accent)] border-[var(--accent)]'
                      : 'bg-[var(--paper-elevated)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--accent)]'
                  }`}
                >
                  {isActivePlaying
                    ? <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    : <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />}
                  {isActivePlaying ? 'Pause' : isActive ? 'Resume' : 'Load & play'}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
