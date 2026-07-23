import { useState } from 'react'
import './App.css'

const quotes = [
  {
    text: 'Başlamak için mükemmel olmak zorunda değilsin.',
    author: 'Zig Ziglar'
  },
  {
    text: 'Başarının sırrı başlamaktır.',
    author: 'Mark Twain'
  },
  {
    text: 'Küçük adımlar büyük değişimler oluşturur.',
    author: 'Bilinmiyor'
  },
  {
    text: 'Hata yapmak, öğrenmenin bir parçasıdır.',
    author: 'Bilinmiyor'
  },
  {
    text: 'Yapabileceğine inanırsan yolun yarısını geçersin.',
    author: 'Theodore Roosevelt'
  },
  {
    text: 'Bugün yaptığın işler yarınını şekillendirir.',
    author: 'Bilinmiyor'
  },
  {
    text: 'Disiplin, hedef ile başarı arasındaki köprüdür.',
    author: 'Jim Rohn'
  },
  {
    text: 'İlerlemenin sırrı harekete geçmektir.',
    author: 'Mark Twain'
  },
  {
    text: 'Zor yollar çoğu zaman güzel yerlere çıkar.',
    author: 'Bilinmiyor'
  }
]

function App() {
  const [quote, setQuote] = useState(quotes[0])

  const getRandomQuote = () => {
    let randomIndex = Math.floor(Math.random() * quotes.length)

    while (quotes[randomIndex].text === quote.text) {
      randomIndex = Math.floor(Math.random() * quotes.length)
    }
    setQuote(quotes[randomIndex])
  }

  return (
    <main className='app'>
      <section className='quote-card'>
        <h1>Günün Sözü</h1>

        <p className="quote-text">{quote.text}</p>
        <p className="quote-author">{quote.author}</p>

        <button className="quote-button" onClick={getRandomQuote}>Yeni Söz</button>
      </section>
    </main>
  )
}

export default App