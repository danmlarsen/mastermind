import { twMerge } from 'tailwind-merge';
import { useMastermind } from './useMastermind';
import { COLORMAP, COLORS } from './gameLogic';

function App() {
  const { board, currentGuess, matches, correctGuessIdx, status, addColor, resetGuess, restart } = useMastermind();

  return (
    <div className="min-h-screen grid place-items-center bg-slate-900 text-white">
      <div className="space-y-4 flex flex-col items-center">
        <ul className="space-y-2">
          {board.map((guess, guessIdx) => {
            return (
              <li className="grid grid-cols-[1fr_auto] gap-4" key={guessIdx}>
                <div className="flex gap-2">
                  {guess.map((color, idx) => (
                    <div
                      className={twMerge(
                        'size-10 bg-slate-800 grid place-items-center font-bold border border-slate-700',
                        guessIdx === correctGuessIdx && 'border-green-500',
                      )}
                      key={idx}
                      style={color ? { backgroundColor: COLORMAP.get(color) } : undefined}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1 size-10">
                  {matches[guessIdx].map((m, idx) => (
                    <div key={idx} className={twMerge('bg-slate-800', m === 'R' && 'bg-red-500', m === 'W' && 'bg-white')} />
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="text-center space-y-2">
          <p className="text-sm uppercase">Current Guess</p>
          <div className="grid grid-cols-4 grow gap-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="text-center size-10 bg-slate-800 grid place-items-center font-bold"
                style={currentGuess[idx] ? { backgroundColor: COLORMAP.get(currentGuess[idx]) } : undefined}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          {COLORS.map(color => (
            <button
              className="size-15 bg-slate-800 font-bold disabled:opacity-50"
              key={color}
              onClick={() => addColor(color)}
              style={color ? { backgroundColor: COLORMAP.get(color) } : undefined}
              aria-label={color}
              disabled={status !== 'GUESSING'}
            ></button>
          ))}
        </div>
        <div className="flex gap-4">
          <button className="bg-slate-800 px-4 py-2 rounded-md uppercase font-bold" onClick={() => resetGuess()}>
            Reset guess
          </button>
          <button className="bg-slate-800 px-4 py-2 rounded-md uppercase font-bold" onClick={() => restart()}>
            Restart game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
