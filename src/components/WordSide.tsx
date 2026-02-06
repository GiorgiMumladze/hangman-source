import './WordSide.css';

type WordSideProps = {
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

function WordSide({ setGameStarted, word, randomWord, handleGuess, correctLetters, wrongLetters, setCorrectLetters, setWrongLetters, wordHint }: WordSideProps) {

  const KeyBoardRows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ];

  const isGameWon =
    !!word &&
    word.split('').every(letter =>
      correctLetters?.includes(letter.toUpperCase())
    );

  const isGameLost = wrongLetters.length >= 7;

  const isGameOver = isGameWon || isGameLost;


  return (
    <div className='hangman-wordside'>
      <div className='word-hint'>Hint: {wordHint}</div>
      <div className='word-container'>
        {
          word?.split('').map((letter, index) => (
            <div key={index} className='word-letter'>{
              correctLetters?.includes(letter.toUpperCase()) ? letter.toUpperCase() : ''
            }</div>
          ))
        }

      </div>
      <div className='keyboard-container'>
        <div className="keyboard">
          {KeyBoardRows.map((row, rowIndex) => (
            <div key={rowIndex} className="keyboard-row">
              {row.map(letter => (
                <button
                  key={letter}
                  onClick={() => handleGuess(letter)}
                  disabled={
                    correctLetters?.includes(letter) ||
                    wrongLetters?.includes(letter) || wrongLetters.length >= 7
                  }
                  className={`keyboard-button
                  ${correctLetters?.includes(letter) ? 'correct' : ''}
                  ${wrongLetters?.includes(letter) ? 'wrong' : ''}
                `}
                >
                  {letter}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className='game-control-buttons'>
        <div className='play-again-button'
          onClick={
            () => {
              randomWord && randomWord();
              setCorrectLetters && setCorrectLetters([]);
              setWrongLetters && setWrongLetters([]);
            }
          }>Play Again</div>

        <div className='exit-game-button' onClick={
          () => {
            setGameStarted(false);
            setCorrectLetters && setCorrectLetters([]);
            setWrongLetters && setWrongLetters([]);
          }
        }>Exit Game</div>
      </div>

      {isGameOver && (
        <div className='game-result'>
          <div className='game-result-header'>
            {isGameWon ? 'Congratulations! You Won!' : 'Game Over'}
          </div>

          {isGameLost && (
            <div className='game-result-word'>The word was: {word}</div>
          )}

          <div className='game-result-buttons'>
            <div
              className='play-again-button'
              onClick={() => {
                randomWord?.();
                setCorrectLetters?.([]);
                setWrongLetters?.([]);
              }}
            >
              Play Again
            </div>

            <div
              className='exit-game-button'
              onClick={() => {
                setGameStarted(false);
                setCorrectLetters?.([]);
                setWrongLetters?.([]);
              }}
            >
              Exit Game
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default WordSide;