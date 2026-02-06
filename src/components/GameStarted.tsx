import './GameStarted.css';
import WordSide from './WordSide';

type gameStartedProps = {
  setGameStarted: React.Dispatch<React.SetStateAction<boolean>>;
  word?: string;
  randomWord?: () => void;
  handleGuess: (letter: string) => void;
  correctLetters?: string[];
  wrongLetters: string[];
  setCorrectLetters?: React.Dispatch<React.SetStateAction<string[]>>;
  setWrongLetters?: React.Dispatch<React.SetStateAction<string[]>>;
  wordHint: string;
}

function GameStarted({ setGameStarted, word, randomWord, handleGuess, correctLetters, wrongLetters, setCorrectLetters, setWrongLetters, wordHint }: gameStartedProps) {
  return (
    <div className='hangman-wrapper'>
      <div className='hangman'>
        <div className='post'>
          <div className='post-horizontal-big'
            style={{ opacity: wrongLetters.length >= 1 ? 1 : 0 }}></div>

          <div className='post-vertical-small'
            style={{ opacity: wrongLetters.length >= 1 ? 1 : 0 }}></div>

          <div className='post-vertical-big'
            style={{ opacity: wrongLetters.length >= 1 ? 1 : 0 }}></div>

          <div className='post-horizontal-small'></div>

          <div className='hangman-head'
            style={{ opacity: wrongLetters.length >= 2 ? 1 : 0 }}></div>

          <div className='hangman-body'
            style={{ opacity: wrongLetters.length >= 3 ? 1 : 0 }}></div>

          <div className='hangman-left-hand'
            style={{ opacity: wrongLetters.length >= 4 ? 1 : 0 }}></div>

          <div className='hangman-right-hand'
            style={{ opacity: wrongLetters.length >= 5 ? 1 : 0 }}></div>

          <div className='hangman-left-foot'
            style={{ opacity: wrongLetters.length >= 6 ? 1 : 0 }}></div>

          <div className='hangman-right-foot'
            style={{ opacity: wrongLetters.length >= 7 ? 1 : 0 }}></div>
        </div>

        <WordSide
          setGameStarted={setGameStarted}
          word={word}
          randomWord={randomWord}
          handleGuess={handleGuess}
          correctLetters={correctLetters}
          wrongLetters={wrongLetters}
          setCorrectLetters={setCorrectLetters}
          setWrongLetters={setWrongLetters}
          wordHint={wordHint} />
      </div>
    </div>
  )
}

export default GameStarted;
