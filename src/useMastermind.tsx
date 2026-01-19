import { useEffect, useReducer } from 'react';
import {
  checkGameOver,
  generateBoard,
  generateCode,
  generateMatches,
  getMatchingColors,
  getMatchingPosAndColors,
  isFullMatch,
  type Board,
  type Code,
  type Color,
  type Guess,
  type Matches,
} from './gameLogic';

type GameStatus = 'GUESSING' | 'MATCHING' | 'GAMEOVER';

type State = {
  code: Code;
  currentGuess: Guess;
  board: Board;
  status: GameStatus;
  matches: Matches[];
  correctGuessIdx: number | null;
};

type Action = { type: 'ADD_COLOR'; color: Color } | { type: 'RESET_GUESS' } | { type: 'CHECK_MATCH' } | { type: 'RESTART' } | { type: 'GAMEOVER' };

function initState(): State {
  return {
    code: generateCode(),
    currentGuess: [],
    board: generateBoard(),
    status: 'GUESSING',
    matches: generateBoard(),
    correctGuessIdx: null,
  };
}

function reducer(state: State, action: Action) {
  switch (action.type) {
    case 'ADD_COLOR': {
      if (state.status !== 'GUESSING') return state;
      if (state.currentGuess.length === 4) return state;
      const nextGuess = [...state.currentGuess, action.color];

      return {
        ...state,
        currentGuess: nextGuess,
      };
    }
    case 'RESET_GUESS': {
      return {
        ...state,
        currentGuess: [],
      };
    }
    case 'CHECK_MATCH': {
      const emptyRowIdx = state.board.findIndex(row => row[0] === null);
      if (emptyRowIdx === -1) {
        return state;
      }

      const numR = getMatchingPosAndColors(state.code, state.currentGuess);
      const numW = Math.max(getMatchingColors(state.code, state.currentGuess) - numR, 0);
      const nextMatches = state.matches.map((m, idx) => (idx === emptyRowIdx ? generateMatches(numR, numW) : m));

      const nextBoard = state.board.map((row, idx) => (idx === emptyRowIdx ? [...state.currentGuess] : row));

      if (isFullMatch(numR)) {
        return {
          ...state,
          board: nextBoard,
          matches: nextMatches,
          status: 'GAMEOVER' as GameStatus,
          correctGuessIdx: emptyRowIdx,
        };
      } else {
        return {
          ...state,
          board: nextBoard,
          currentGuess: [],
          matches: nextMatches,
        };
      }
    }
    case 'GAMEOVER': {
      return {
        ...state,
        status: 'GAMEOVER' as GameStatus,
      };
    }
    case 'RESTART':
      return initState();
  }
}

export function useMastermind() {
  const [state, dispatch] = useReducer(reducer, null, initState);

  useEffect(() => {
    if (state.currentGuess.length === 4) {
      dispatch({ type: 'CHECK_MATCH' });
    }
  }, [state.currentGuess]);

  useEffect(() => {
    if (checkGameOver(state.board)) {
      dispatch({ type: 'GAMEOVER' });
    }
  }, [state.board]);

  return {
    ...state,
    addColor: (color: Color) => dispatch({ type: 'ADD_COLOR', color: color }),
    resetGuess: () => dispatch({ type: 'RESET_GUESS' }),
    restart: () => dispatch({ type: 'RESTART' }),
  };
}
