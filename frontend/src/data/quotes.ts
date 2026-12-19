import type { Quote } from '@/types/quote'

/**
 * Built-in quote pool. Used as a fallback when the backend API is unreachable,
 * and as the dataset the backend can serve once wired up.
 */
export const quotes: Quote[] = [
  {
    id: '1',
    text: 'The only way to do great work is to love what you do.',
    author: 'Steve Jobs',
    category: 'Motivation',
  },
  {
    id: '2',
    text: "Life is what happens to you while you're busy making other plans.",
    author: 'John Lennon',
    category: 'Life',
  },
  {
    id: '3',
    text: 'In the middle of difficulty lies opportunity.',
    author: 'Albert Einstein',
    category: 'Wisdom',
  },
  {
    id: '4',
    text: 'It is never too late to be what you might have been.',
    author: 'George Eliot',
    category: 'Motivation',
  },
  {
    id: '5',
    text: "Whether you think you can or you think you can't, you're right.",
    author: 'Henry Ford',
    category: 'Motivation',
  },
  {
    id: '6',
    text: 'The journey of a thousand miles begins with a single step.',
    author: 'Lao Tzu',
    category: 'Wisdom',
  },
  {
    id: '7',
    text: 'Well done is better than well said.',
    author: 'Benjamin Franklin',
    category: 'Wisdom',
  },
  {
    id: '8',
    text: 'It does not matter how slowly you go as long as you do not stop.',
    author: 'Confucius',
    category: 'Motivation',
  },
  {
    id: '9',
    text: 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.',
    author: 'Will Durant',
    category: 'Wisdom',
  },
  {
    id: '10',
    text: 'The best time to plant a tree was twenty years ago. The second best time is now.',
    author: 'Chinese Proverb',
    category: 'Wisdom',
  },
  {
    id: '11',
    text: 'Happiness is not something ready made. It comes from your own actions.',
    author: 'Dalai Lama',
    category: 'Life',
  },
  {
    id: '12',
    text: 'Everything you can imagine is real.',
    author: 'Pablo Picasso',
    category: 'Creativity',
  },
  {
    id: '13',
    text: 'Creativity is intelligence having fun.',
    author: 'Albert Einstein',
    category: 'Creativity',
  },
  {
    id: '14',
    text: "You miss 100% of the shots you don't take.",
    author: 'Wayne Gretzky',
    category: 'Courage',
  },
  {
    id: '15',
    text: 'Courage is not the absence of fear, but the triumph over it.',
    author: 'Nelson Mandela',
    category: 'Courage',
  },
  {
    id: '16',
    text: 'The only thing we have to fear is fear itself.',
    author: 'Franklin D. Roosevelt',
    category: 'Courage',
  },
  {
    id: '17',
    text: 'Be the change that you wish to see in the world.',
    author: 'Mahatma Gandhi',
    category: 'Kindness',
  },
  {
    id: '18',
    text: 'No one can make you feel inferior without your consent.',
    author: 'Eleanor Roosevelt',
    category: 'Wisdom',
  },
  {
    id: '19',
    text: 'The future belongs to those who believe in the beauty of their dreams.',
    author: 'Eleanor Roosevelt',
    category: 'Motivation',
  },
  {
    id: '20',
    text: 'Not all those who wander are lost.',
    author: 'J.R.R. Tolkien',
    category: 'Life',
  },
  {
    id: '21',
    text: 'The unexamined life is not worth living.',
    author: 'Socrates',
    category: 'Wisdom',
  },
  {
    id: '22',
    text: 'Knowing yourself is the beginning of all wisdom.',
    author: 'Aristotle',
    category: 'Wisdom',
  },
  {
    id: '23',
    text: 'It is better to be hated for what you are than to be loved for what you are not.',
    author: 'André Gide',
    category: 'Life',
  },
  {
    id: '24',
    text: "Imperfection is beauty, madness is genius, and it's better to be absolutely ridiculous than absolutely boring.",
    author: 'Marilyn Monroe',
    category: 'Humor',
  },
  {
    id: '25',
    text: "Try to be a rainbow in someone's cloud.",
    author: 'Maya Angelou',
    category: 'Kindness',
  },
  {
    id: '26',
    text: 'If you want to lift yourself up, lift up someone else.',
    author: 'Booker T. Washington',
    category: 'Kindness',
  },
  {
    id: '27',
    text: 'Do what you can, with what you have, where you are.',
    author: 'Theodore Roosevelt',
    category: 'Motivation',
  },
  {
    id: '28',
    text: 'The secret of getting ahead is getting started.',
    author: 'Mark Twain',
    category: 'Motivation',
  },
  {
    id: '29',
    text: 'Never put off till tomorrow what may be done day after tomorrow just as well.',
    author: 'Mark Twain',
    category: 'Humor',
  },
  {
    id: '30',
    text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.',
    author: 'Winston Churchill',
    category: 'Success',
  },
  {
    id: '31',
    text: 'Success usually comes to those who are too busy to be looking for it.',
    author: 'Henry David Thoreau',
    category: 'Success',
  },
  {
    id: '32',
    text: 'The best way to predict the future is to invent it.',
    author: 'Alan Kay',
    category: 'Creativity',
  },
  {
    id: '33',
    text: 'Simplicity is the ultimate sophistication.',
    author: 'Leonardo da Vinci',
    category: 'Creativity',
  },
  { id: '34', text: 'What we think, we become.', author: 'Buddha', category: 'Wisdom' },
  { id: '35', text: 'Turn your wounds into wisdom.', author: 'Oprah Winfrey', category: 'Life' },
  {
    id: '36',
    text: 'The two most important days in your life are the day you are born and the day you find out why.',
    author: 'Mark Twain',
    category: 'Life',
  },
  {
    id: '37',
    text: 'Do not go where the path may lead, go instead where there is no path and leave a trail.',
    author: 'Ralph Waldo Emerson',
    category: 'Courage',
  },
  {
    id: '38',
    text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.',
    author: 'Ralph Waldo Emerson',
    category: 'Wisdom',
  },
  {
    id: '39',
    text: 'Life is really simple, but we insist on making it complicated.',
    author: 'Confucius',
    category: 'Life',
  },
  {
    id: '40',
    text: 'The best revenge is massive success.',
    author: 'Frank Sinatra',
    category: 'Success',
  },
  {
    id: '41',
    text: "Don't watch the clock; do what it does. Keep going.",
    author: 'Sam Levenson',
    category: 'Motivation',
  },
  {
    id: '42',
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: 'Thomas A. Edison',
    category: 'Success',
  },
  {
    id: '43',
    text: 'A journey is best measured in friends, rather than miles.',
    author: 'Tim Cahill',
    category: 'Life',
  },
  {
    id: '44',
    text: 'You are never too old to set another goal or to dream a new dream.',
    author: 'C.S. Lewis',
    category: 'Motivation',
  },
  {
    id: '45',
    text: 'The only limit to our realization of tomorrow is our doubts of today.',
    author: 'Franklin D. Roosevelt',
    category: 'Motivation',
  },
  {
    id: '46',
    text: 'Gratitude is not only the greatest of virtues, but the parent of all others.',
    author: 'Cicero',
    category: 'Wisdom',
  },
  {
    id: '47',
    text: 'The purpose of our lives is to be happy.',
    author: 'Dalai Lama',
    category: 'Life',
  },
  {
    id: '48',
    text: 'Strive not to be a success, but rather to be of value.',
    author: 'Albert Einstein',
    category: 'Success',
  },
  {
    id: '49',
    text: 'Go confidently in the direction of your dreams. Live the life you have imagined.',
    author: 'Henry David Thoreau',
    category: 'Motivation',
  },
  {
    id: '50',
    text: "Once you choose hope, anything's possible.",
    author: 'Christopher Reeve',
    category: 'Courage',
  },
]

/**
 * Pick a random quote from the local pool, avoiding the given id so the user
 * doesn't see the same quote twice in a row.
 */
export function pickRandomQuote(excludeId?: string): Quote {
  const pool = quotes.length > 1 ? quotes.filter((q) => q.id !== excludeId) : quotes
  return pool[Math.floor(Math.random() * pool.length)] as Quote
}
