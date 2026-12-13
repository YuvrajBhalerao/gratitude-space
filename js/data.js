(function (global) {
  'use strict';

  const EXERCISES = [
    [
      'Count Your Blessings',
      'Count Your Blessings',
      'Think of the blessings that already make your life special.',
      'What are ten things you are grateful for today? Think about why each one matters to you.'
    ],
    [
      'The Magic',
      'The Magic Rock',
      'Remember the best thing that happened to you today.',
      'What was the best thing that happened today? Relive that moment and feel grateful for it.'
    ],
    [
      'Gratitude & People',
      'Grateful for Someone',
      'Bring to mind someone who has made a positive difference in your life.',
      'Who are you genuinely grateful to have in your life? What did they do, and how did it make you feel?'
    ],
    [
      'Dreams & Goals',
      'Gratitude for Your Dreams',
      'Appreciate the possibilities and opportunities you are working towards.',
      'Imagine a meaningful goal becoming reality. What would you be grateful for? What small step can you appreciate today?'
    ],
    [
      'Everyday Wonders',
      'Appreciate the Ordinary',
      'Notice the little things that are easy to overlook.',
      'Which ordinary things in your day make your life more comfortable, joyful or beautiful?'
    ],
    [
      'Self Gratitude',
      'Thank Yourself',
      'Recognise your own effort, courage and progress.',
      'What is one thing you appreciate about yourself? What challenge have you handled that deserves recognition?'
    ]
  ];

  const QUOTES = [
    {
      book: 'The Magic',
      kind: 'Short excerpt',
      text: 'Your life will change—as if by magic—with gratitude.',
      note: 'Brief excerpt from the publisher’s official description of The Magic.'
    },
    {
      book: 'The Secret',
      kind: 'Short excerpt',
      text: 'I am so happy and grateful now that...',
      note: 'A short phrase used in the Creative Process described in The Secret.'
    },
    {
      book: 'The Magic',
      kind: 'Inspired reflection',
      text: 'Let gratitude be the first thing you notice, not the last thing you remember.',
      note: 'Original reflection inspired by The Magic’s daily gratitude practice.'
    },
    {
      book: 'The Magic',
      kind: 'Inspired reflection',
      text: 'Name the good that is already here. Give each blessing your full attention.',
      note: 'Original reflection inspired by the book’s Count Your Blessings practice.'
    },
    {
      book: 'The Power',
      kind: 'Inspired reflection',
      text: 'Let appreciation guide the way you meet people, opportunities and ordinary moments.',
      note: 'Original reflection inspired by The Power’s emphasis on love and appreciation.'
    },
    {
      book: 'The Power',
      kind: 'Inspired reflection',
      text: 'A grateful heart can change the way an ordinary day feels.',
      note: 'Original reflection inspired by The Power.'
    },
    {
      book: 'Hero',
      kind: 'Inspired reflection',
      text: 'Be thankful for the courage to take the next step, even before the whole path is clear.',
      note: 'Original reflection inspired by Hero’s themes of purpose and perseverance.'
    },
    {
      book: 'Hero',
      kind: 'Inspired reflection',
      text: 'Celebrate how far you have travelled, and keep moving towards what matters.',
      note: 'Original reflection inspired by Hero.'
    },
    {
      book: 'The Greatest Secret',
      kind: 'Inspired reflection',
      text: 'Pause. Let the noise settle. Notice the quiet space in which this moment is happening.',
      note: 'Original reflection inspired by The Greatest Secret’s themes of awareness and stillness.'
    },
    {
      book: 'The Greatest Secret',
      kind: 'Inspired reflection',
      text: 'You can meet this moment with gentleness, without needing it to be perfect.',
      note: 'Original reflection inspired by The Greatest Secret.'
    },
    {
      book: 'The Secret',
      kind: 'Inspired reflection',
      text: 'Give your attention to the life you want to build, and take one meaningful step today.',
      note: 'Original reflection inspired by The Secret’s focus on thoughts and intention.'
    },
    {
      book: 'The Secret Gratitude Book',
      kind: 'Inspired reflection',
      text: 'Make room each day to notice what life has already placed in your hands.',
      note: 'Original reflection inspired by The Secret Gratitude Book’s journal format.'
    }
  ];

  global.GratitudeData = {
    EXERCISES,
    QUOTES
  };
})(window);
