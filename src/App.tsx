import './App.css'
import GameStarted from './components/GameStarted'
import { useState } from 'react'
import data from './data/data.json'
import hangmanLogo from '/images/hangman-logo.png'
import hints from './data/hints.json'
function App() {


  const [word, setWord] = useState('');
  const [gameStarted, setGameStarted] = useState(false)

  const [correctLetters, setCorrectLetters] = useState<string[]>([]);
  const [wrongLetters, setWrongLetters] = useState<string[]>([]);

  const [wordHint, setWordHint] = useState<string>('');

  function randomWord() {
    const randomIndex = Math.floor(Math.random() * data.length);
    const randomWord = data[randomIndex];
    const randomHint = hints[randomIndex];
    setWord(randomWord);
    setWordHint(randomHint);
  }

  const handleGuess = (letter: string) => {
    if (!word) return;

    const upper = letter.toUpperCase();

    if (correctLetters.includes(upper) || wrongLetters.includes(upper)) return;

    if (word.toUpperCase().includes(upper)) {
      setCorrectLetters(prev => [...prev, upper]);
    } else {
      setWrongLetters(prev => [...prev, upper]);
    }
  };

  return (
    (gameStarted) ? <div className='app-wrapper'
    ><GameStarted
        setGameStarted={setGameStarted}
        word={word}
        randomWord={randomWord}
        handleGuess={handleGuess}
        correctLetters={correctLetters}
        wrongLetters={wrongLetters}
        setCorrectLetters={setCorrectLetters}
        setWrongLetters={setWrongLetters}
        wordHint={wordHint}
      />
    </div> :
      <div className='app-wrapper'>
        <div className='app-container'>
          <div className='web-left-panel'>
            <img src={hangmanLogo} className='hangman-logo' />
          </div>
          <div className='web-right-panel'>
            <div className='hangman-words'>Hangman Words</div>
            <div className='play-button' onClick={() => {
              setGameStarted(true);
              randomWord();
              setCorrectLetters([]);
              setWrongLetters([]);
            }}>Play</div>
          </div>
        </div>
      </div>
  )
}

export default App
