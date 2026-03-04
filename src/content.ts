import { GrammarTopic } from './types';

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'tenses-present-simple',
    title: 'Present Simple Tense',
    hindiTitle: 'सामान्य वर्तमान काल',
    category: 'Tenses',
    explanation: 'Used for habits, general truths, and fixed arrangements.',
    hindiExplanation: 'इसका उपयोग आदतों, सामान्य सत्यों और निश्चित व्यवस्थाओं के लिए किया जाता है।',
    rules: [
      'Positive: Subject + V1 (s/es with he/she/it) + Object',
      'Negative: Subject + do/does + not + V1 + Object',
      'Question: Do/Does + Subject + V1 + Object?'
    ],
    examples: [
      { english: 'He goes to school.', hindi: 'वह स्कूल जाता है।' },
      { english: 'I play cricket.', hindi: 'मैं क्रिकेट खेलता हूँ।' },
      { english: 'The sun rises in the east.', hindi: 'सूरज पूर्व में उगता है।' },
      { english: 'She does not like tea.', hindi: 'उसे चाय पसंद नहीं है।' },
      { english: 'Do you speak English?', hindi: 'क्या आप अंग्रेजी बोलते हैं?' }
    ]
  },
  {
    id: 'articles-a-an-the',
    title: 'Articles (A, An, The)',
    hindiTitle: 'लेख (A, An, The)',
    category: 'Articles',
    explanation: 'Articles are used before nouns to define them as specific or general.',
    hindiExplanation: 'संज्ञा (Noun) से पहले उनका उपयोग उन्हें विशिष्ट या सामान्य के रूप में परिभाषित करने के लिए किया जाता है।',
    rules: [
      'Use "A" before words starting with a consonant sound.',
      'Use "An" before words starting with a vowel sound (a, e, i, o, u).',
      'Use "The" for specific objects or things already mentioned.'
    ],
    examples: [
      { english: 'A boy is playing.', hindi: 'एक लड़का खेल रहा है।' },
      { english: 'An apple a day keeps the doctor away.', hindi: 'हर दिन एक सेब डॉक्टर को दूर रखता है।' },
      { english: 'The sun is hot.', hindi: 'सूरज गर्म है।' },
      { english: 'I saw a movie. The movie was great.', hindi: 'मैंने एक फिल्म देखी। वह फिल्म बहुत अच्छी थी।' }
    ]
  },
  {
    id: 'parts-of-speech-noun',
    title: 'Noun',
    hindiTitle: 'संज्ञा',
    category: 'Parts of Speech',
    explanation: 'A noun is a name of a person, place, thing, or idea.',
    hindiExplanation: 'संज्ञा किसी व्यक्ति, स्थान, वस्तु या विचार का नाम है।',
    rules: [
      'Proper Noun: Specific names (e.g., Ram, Delhi).',
      'Common Noun: General names (e.g., boy, city).',
      'Abstract Noun: Feelings or ideas (e.g., love, honesty).'
    ],
    examples: [
      { english: 'Ram is a good boy.', hindi: 'राम एक अच्छा लड़का है।' },
      { english: 'Delhi is the capital of India.', hindi: 'दिल्ली भारत की राजधानी है।' },
      { english: 'Honesty is the best policy.', hindi: 'ईमानदारी सबसे अच्छी नीति है।' }
    ]
  },
  {
    id: 'tenses-past-simple',
    title: 'Past Simple Tense',
    hindiTitle: 'सामान्य भूतकाल',
    category: 'Tenses',
    explanation: 'Used for actions that happened at a specific time in the past.',
    hindiExplanation: 'इसका उपयोग उन कार्यों के लिए किया जाता है जो अतीत में एक निश्चित समय पर हुए थे।',
    rules: [
      'Positive: Subject + V2 + Object',
      'Negative: Subject + did + not + V1 + Object',
      'Question: Did + Subject + V1 + Object?'
    ],
    examples: [
      { english: 'I played football yesterday.', hindi: 'मैंने कल फुटबॉल खेला।' },
      { english: 'She did not go to the party.', hindi: 'वह पार्टी में नहीं गई।' },
      { english: 'Did you see that movie?', hindi: 'क्या आपने वह फिल्म देखी?' }
    ]
  },
  {
    id: 'modals-can-could',
    title: 'Modal Verbs (Can, Could)',
    hindiTitle: 'मोडल वर्ब्स (Can, Could)',
    category: 'Modals',
    explanation: '"Can" is used for present ability, "Could" for past ability or polite requests.',
    hindiExplanation: '"Can" का उपयोग वर्तमान क्षमता के लिए किया जाता है, "Could" का उपयोग पिछली क्षमता या विनम्र अनुरोधों के लिए किया जाता है।',
    rules: [
      'Can: Ability, Permission, Possibility (Present).',
      'Could: Past Ability, Polite Request, Suggestion.'
    ],
    examples: [
      { english: 'I can speak English.', hindi: 'मैं अंग्रेजी बोल सकता हूँ।' },
      { english: 'Could you please help me?', hindi: 'क्या आप कृपया मेरी मदद कर सकते हैं?' },
      { english: 'He could run fast when he was young.', hindi: 'जब वह छोटा था तब वह तेज़ दौड़ सकता था।' }
    ]
  },
  {
    id: 'active-passive-voice',
    title: 'Active & Passive Voice',
    hindiTitle: 'कर्तृवाच्य और कर्मवाच्य',
    category: 'Voice',
    explanation: 'Active voice focuses on the doer, Passive voice focuses on the action or the receiver.',
    hindiExplanation: 'Active voice कर्ता पर ध्यान केंद्रित करता है, Passive voice क्रिया या प्राप्तकर्ता पर ध्यान केंद्रित करता है।',
    rules: [
      'Active: Subject + Verb + Object',
      'Passive: Object + be + V3 + by + Subject'
    ],
    examples: [
      { english: 'Ram eats an apple.', hindi: 'राम सेब खाता है।' },
      { english: 'An apple is eaten by Ram.', hindi: 'राम द्वारा एक सेब खाया जाता है।' }
    ]
  },
  {
    id: 'subject-verb-agreement',
    title: 'Subject-Verb Agreement',
    hindiTitle: 'कर्ता-क्रिया समझौता',
    category: 'Rules',
    explanation: 'The subject and verb must agree in number: both must be singular or both must be plural.',
    hindiExplanation: 'कर्ता और क्रिया संख्या में सहमत होने चाहिए: दोनों एकवचन होने चाहिए या दोनों बहुवचन होने चाहिए।',
    rules: [
      'Singular subject takes a singular verb (e.g., He plays).',
      'Plural subject takes a plural verb (e.g., They play).',
      'Words like "everyone", "each" take singular verbs.'
    ],
    examples: [
      { english: 'The dog barks.', hindi: 'कुत्ता भौंकता है।' },
      { english: 'The dogs bark.', hindi: 'कुत्ते भौंकते हैं।' },
      { english: 'Everyone is happy.', hindi: 'हर कोई खुश है।' }
    ]
  },
  {
    id: 'direct-indirect-speech',
    title: 'Direct & Indirect Speech',
    hindiTitle: 'प्रत्यक्ष और अप्रत्यक्ष कथन',
    category: 'Speech',
    explanation: 'Direct speech reports the exact words. Indirect speech reports the idea without exact words.',
    hindiExplanation: 'Direct speech सटीक शब्दों की रिपोर्ट करता है। Indirect speech सटीक शब्दों के बिना विचार की रिपोर्ट करता है।',
    rules: [
      'Change of tense: Present Simple becomes Past Simple.',
      'Change of pronouns: "I" becomes "he/she".',
      'Change of time: "now" becomes "then".'
    ],
    examples: [
      { english: 'He said, "I am happy."', hindi: 'उसने कहा, "मैं खुश हूँ।"' },
      { english: 'He said that he was happy.', hindi: 'उसने कहा कि वह खुश था।' }
    ]
  }
];
