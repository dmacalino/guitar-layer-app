// Scale suggestions for individual chords
export const chordScaleMappings: Record<string, { scales: string[]; capo: number }> = {
  // Major chords
  'C': { scales: ['C Major', 'C Pentatonic Major', 'C Blues'], capo: 0 },
  'G': { scales: ['G Major', 'G Pentatonic Major', 'G Blues'], capo: 0 },
  'D': { scales: ['D Major', 'D Pentatonic Major', 'D Blues'], capo: 0 },
  'A': { scales: ['A Major', 'A Pentatonic Major', 'A Blues'], capo: 0 },
  'E': { scales: ['E Major', 'E Pentatonic Major', 'E Blues'], capo: 0 },
  'F': { scales: ['F Major', 'F Pentatonic Major', 'F Blues'], capo: 1 },
  'B': { scales: ['B Major', 'B Pentatonic Major', 'B Blues'], capo: 2 },
  'Bb': { scales: ['Bb Major', 'Bb Pentatonic Major', 'Bb Blues'], capo: 1 },
  
  // Minor chords
  'Am': { scales: ['A Minor', 'A Pentatonic Minor', 'A Blues'], capo: 0 },
  'Em': { scales: ['E Minor', 'E Pentatonic Minor', 'E Blues'], capo: 0 },
  'Dm': { scales: ['D Minor', 'D Pentatonic Minor', 'D Blues'], capo: 0 },
  'Bm': { scales: ['B Minor', 'B Pentatonic Minor', 'B Blues'], capo: 2 },
  'Gm': { scales: ['G Minor', 'G Pentatonic Minor', 'G Blues'], capo: 3 },
  'Fm': { scales: ['F Minor', 'F Pentatonic Minor', 'F Blues'], capo: 1 },
  'Cm': { scales: ['C Minor', 'C Pentatonic Minor', 'C Blues'], capo: 3 },
};

// Scale note mappings - what notes are in each scale
export const scaleNotes: Record<string, string[]> = {
  'C Major': ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  'C Pentatonic Major': ['C', 'D', 'E', 'G', 'A'],
  'C Blues': ['C', 'D', 'Eb', 'E', 'G', 'A'],
  'G Major': ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
  'G Pentatonic Major': ['G', 'A', 'B', 'D', 'E'],
  'G Blues': ['G', 'A', 'Bb', 'B', 'D', 'E'],
  'D Major': ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
  'D Pentatonic Major': ['D', 'E', 'F#', 'A', 'B'],
  'D Blues': ['D', 'E', 'F', 'F#', 'A', 'B'],
  'A Major': ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
  'A Pentatonic Major': ['A', 'B', 'C#', 'E', 'F#'],
  'A Blues': ['A', 'B', 'C', 'C#', 'E', 'F#'],
  'E Major': ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
  'E Pentatonic Major': ['E', 'F#', 'G#', 'B', 'C#'],
  'E Blues': ['E', 'F#', 'G', 'G#', 'B', 'C#'],
  'F Major': ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'],
  'F Pentatonic Major': ['F', 'G', 'A', 'C', 'D'],
  'F Blues': ['F', 'G', 'Ab', 'A', 'C', 'D'],
  'A Minor': ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  'A Pentatonic Minor': ['A', 'C', 'D', 'E', 'G'],
  'E Minor': ['E', 'F#', 'G', 'A', 'B', 'C', 'D'],
  'E Pentatonic Minor': ['E', 'G', 'A', 'B', 'D'],
  'D Minor': ['D', 'E', 'F', 'G', 'A', 'Bb', 'C'],
  'D Pentatonic Minor': ['D', 'F', 'G', 'A', 'C'],
  'C Minor': ['C', 'D', 'Eb', 'F', 'G', 'Ab', 'Bb'],
  'C Pentatonic Minor': ['C', 'Eb', 'F', 'G', 'Bb'],
};

// Roman numeral to chord conversion for major keys
export const majorKeyChords: Record<string, Record<string, string>> = {
  'C': { 'I': 'C', 'ii': 'Dm', 'iii': 'Em', 'IV': 'F', 'V': 'G', 'vi': 'Am', 'vii': 'Bdim' },
  'G': { 'I': 'G', 'ii': 'Am', 'iii': 'Bm', 'IV': 'D', 'V': 'A', 'vi': 'Em', 'vii': 'F#dim' },
  'D': { 'I': 'D', 'ii': 'Em', 'iii': 'F#m', 'IV': 'A', 'V': 'E', 'vi': 'Bm', 'vii': 'C#dim' },
  'A': { 'I': 'A', 'ii': 'Bm', 'iii': 'C#m', 'IV': 'D', 'V': 'E', 'vi': 'F#m', 'vii': 'G#dim' },
  'E': { 'I': 'E', 'ii': 'F#m', 'iii': 'G#m', 'IV': 'A', 'V': 'B', 'vi': 'C#m', 'vii': 'D#dim' },
  'F': { 'I': 'F', 'ii': 'Gm', 'iii': 'Am', 'IV': 'Bb', 'V': 'C', 'vi': 'Dm', 'vii': 'Edim' },
};

// Roman numeral to chord conversion for minor keys
export const minorKeyChords: Record<string, Record<string, string>> = {
  'A': { 'i': 'Am', 'ii': 'Bdim', 'III': 'C', 'iv': 'Dm', 'v': 'Em', 'VI': 'F', 'VII': 'G' },
  'E': { 'i': 'Em', 'ii': 'F#dim', 'III': 'G', 'iv': 'Am', 'v': 'Bm', 'VI': 'C', 'VII': 'D' },
  'D': { 'i': 'Dm', 'ii': 'Edim', 'III': 'F', 'iv': 'Gm', 'v': 'Am', 'VI': 'Bb', 'VII': 'C' },
  'C': { 'i': 'Cm', 'ii': 'Ddim', 'III': 'Eb', 'iv': 'Fm', 'v': 'Gm', 'VI': 'Ab', 'VII': 'Bb' },
};

// Second progression suggestions (to layer on top of main progression)
export const secondProgressions: Record<string, {
  progression: string;
  description: string;
}> = {
  'I-V-vi-IV': {
    progression: 'iii-vi-ii-V',
    description: 'Creates interesting harmonic tension and movement underneath your main progression'
  },
  'vi-IV-I-V': {
    progression: 'I-V-ii-vi',
    description: 'Balances the emotional feel with an uplifting overlay'
  },
  'I-IV-V': {
    progression: 'V-I-IV',
    description: 'A simple counter-movement that keeps the rhythm tight'
  },
  'ii-V-I': {
    progression: 'vi-II-V',
    description: 'Jazz-style harmony that adds complexity to the progression'
  },
  'i-VII-VI-VII': {
    progression: 'VII-VI-VII-VI',
    description: 'Maintains the dramatic minor key feel with rhythmic variation'
  },
};

// Roman numeral to chord conversion for different keys
const keyMappings: Record<string, Record<string, string>> = {
  'C': { 'I': 'C', 'ii': 'Dm', 'iii': 'Em', 'IV': 'F', 'V': 'G', 'vi': 'Am', 'vii': 'Bdim', 'I': 'C', 'II': 'D', 'III': 'E', 'VI': 'Ab', 'VII': 'Bb' },
  'G': { 'I': 'G', 'ii': 'Am', 'iii': 'Bm', 'IV': 'D', 'V': 'A', 'vi': 'Em', 'vii': 'F#dim', 'II': 'A', 'III': 'B', 'VI': 'Eb', 'VII': 'F' },
  'D': { 'I': 'D', 'ii': 'Em', 'iii': 'F#m', 'IV': 'A', 'V': 'E', 'vi': 'Bm', 'vii': 'C#dim', 'II': 'E', 'III': 'F#', 'VI': 'Bb', 'VII': 'C' },
  'A': { 'I': 'A', 'ii': 'Bm', 'iii': 'C#m', 'IV': 'D', 'V': 'E', 'vi': 'F#m', 'vii': 'G#dim', 'II': 'B', 'III': 'C#', 'VI': 'F', 'VII': 'G' },
  'E': { 'I': 'E', 'ii': 'F#m', 'iii': 'G#m', 'IV': 'A', 'V': 'B', 'vi': 'C#m', 'vii': 'D#dim', 'II': 'F#', 'III': 'G#', 'VI': 'C', 'VII': 'D' },
  'F': { 'I': 'F', 'ii': 'Gm', 'iii': 'Am', 'IV': 'Bb', 'V': 'C', 'vi': 'Dm', 'vii': 'Edim', 'II': 'G', 'III': 'A', 'VI': 'Db', 'VII': 'Eb' },
  'B': { 'I': 'B', 'ii': 'C#m', 'iii': 'D#m', 'IV': 'E', 'V': 'F#', 'vi': 'G#m', 'vii': 'A#dim', 'II': 'C#', 'III': 'D#', 'VI': 'G', 'VII': 'A' },
  'Bb': { 'I': 'Bb', 'ii': 'Cm', 'iii': 'Dm', 'IV': 'Eb', 'V': 'F', 'vi': 'Gm', 'vii': 'Adim', 'II': 'C', 'III': 'D', 'VI': 'Gb', 'VII': 'Ab' },
  'Am': { 'I': 'Am', 'ii': 'Bdim', 'III': 'C', 'IV': 'Dm', 'V': 'E', 'VI': 'F', 'VII': 'G', 'i': 'Am', 'iv': 'Dm', 'v': 'Em', 'VI': 'F', 'VII': 'G' },
  'Em': { 'I': 'Em', 'ii': 'F#dim', 'III': 'G', 'IV': 'Am', 'V': 'B', 'VI': 'C', 'VII': 'D', 'i': 'Em', 'iv': 'Am', 'v': 'Bm', 'VI': 'C', 'VII': 'D' },
  'Dm': { 'I': 'Dm', 'ii': 'Edim', 'III': 'F', 'IV': 'Gm', 'V': 'A', 'VI': 'Bb', 'VII': 'C', 'i': 'Dm', 'iv': 'Gm', 'v': 'Am', 'VI': 'Bb', 'VII': 'C' },
};

// Scale note mappings
const scaleNotes: Record<string, string[]> = {
  'C Major': ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
  'G Major': ['G', 'A', 'B', 'C', 'D', 'E', 'F#'],
  'D Major': ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'],
  'A Major': ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
  'E Major': ['E', 'F#', 'G#', 'A', 'B', 'C#', 'D#'],
  'F Major': ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'],
  'B Major': ['B', 'C#', 'D#', 'E', 'F#', 'G#', 'A#'],
  'Bb Major': ['Bb', 'C', 'D', 'Eb', 'F', 'G', 'A'],
  'C Pentatonic Major': ['C', 'D', 'E', 'G', 'A'],
  'G Pentatonic Major': ['G', 'A', 'B', 'D', 'E'],
  'D Pentatonic Major': ['D', 'E', 'F#', 'A', 'B'],
  'A Pentatonic Major': ['A', 'B', 'C#', 'E', 'F#'],
  'E Pentatonic Major': ['E', 'F#', 'G#', 'B', 'C#'],
  'F Pentatonic Major': ['F', 'G', 'A', 'C', 'D'],
  'B Pentatonic Major': ['B', 'C#', 'D#', 'F#', 'G#'],
  'Bb Pentatonic Major': ['Bb', 'C', 'D', 'F', 'G'],
  'C Blues': ['C', 'Eb', 'F', 'F#', 'G', 'Bb'],
  'G Blues': ['G', 'Bb', 'C', 'C#', 'D', 'F'],
  'D Blues': ['D', 'F', 'G', 'G#', 'A', 'C'],
  'A Blues': ['A', 'C', 'D', 'D#', 'E', 'G'],
  'E Blues': ['E', 'G', 'A', 'A#', 'B', 'D'],
  'F Blues': ['F', 'Ab', 'Bb', 'B', 'C', 'Eb'],
  'B Blues': ['B', 'D', 'E', 'E#', 'F#', 'A'],
  'Bb Blues': ['Bb', 'Db', 'Eb', 'E', 'F', 'Ab'],
  'A Minor': ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
  'E Minor': ['E', 'F#', 'G', 'A', 'B', 'C', 'D'],
  'D Minor': ['D', 'E', 'F', 'G', 'A', 'Bb', 'C'],
  'B Minor': ['B', 'C#', 'D', 'E', 'F#', 'G', 'A'],
  'G Minor': ['G', 'A', 'Bb', 'C', 'D', 'Eb', 'F'],
  'F Minor': ['F', 'G', 'Ab', 'Bb', 'C', 'Db', 'Eb'],
  'C Minor': ['C', 'D', 'Eb', 'F', 'G', 'Ab', 'Bb'],
  'A Pentatonic Minor': ['A', 'C', 'D', 'E', 'G'],
  'E Pentatonic Minor': ['E', 'G', 'A', 'B', 'D'],
  'D Pentatonic Minor': ['D', 'F', 'G', 'A', 'C'],
  'B Pentatonic Minor': ['B', 'D', 'E', 'F#', 'A'],
  'G Pentatonic Minor': ['G', 'Bb', 'C', 'D', 'F'],
  'F Pentatonic Minor': ['F', 'Ab', 'Bb', 'C', 'Eb'],
  'C Pentatonic Minor': ['C', 'Eb', 'F', 'G', 'Bb'],
};

// Detect key from first chord
export function detectKey(firstChord: string): string {
  // Direct mapping for chords
  const chordToKey: Record<string, string> = {
    'C': 'C', 'Cm': 'Am', 'G': 'G', 'Gm': 'Em', 'D': 'D', 'Dm': 'Bm',
    'A': 'A', 'Am': 'F#m', 'E': 'E', 'Em': 'C#m', 'F': 'F', 'Fm': 'Dm',
    'B': 'B', 'Bm': 'G#m', 'Bb': 'Bb', 'Bbm': 'Gbm'
  };
  return chordToKey[firstChord] || 'C';
}

// Convert Roman numeral progression to chord names
export function romanToChords(romanProgression: string, key: string): string {
  const keyMap = keyMappings[key];
  if (!keyMap) return romanProgression; // Fallback

  return romanProgression
    .split('-')
    .map(numeral => keyMap[numeral.trim()] || numeral.trim())
    .join('-');
}

// Get scale notes
export function getScaleNotes(scaleName: string): string[] {
  return scaleNotes[scaleName] || [];
}

// Riff style suggestions for different progressions
export const progressionSuggestions: Record<string, {
  riffStyle: string;
  technique: string;
  tip: string;
  tab?: string;
}> = {
  'I-V-vi-IV': {
    riffStyle: 'Ascending melody',
    technique: 'Play the root notes of each chord in sequence, then add thirds and fifths',
    tip: 'This progression works great with a simple ascending arpeggio. Try playing 1-3-5 on each chord.',
    tab: 'Root → 3rd → 5th per chord'
  },
  'vi-IV-I-V': {
    riffStyle: 'Emotional lead',
    technique: 'Use pentatonic minor starting from the vi chord root',
    tip: 'Perfect for ballads and emotional songs. Focus on smooth string transitions.',
    tab: 'vi pentatonic: -7-5-7-5-7-5 (or similar)'
  },
  'I-IV-V': {
    riffStyle: 'Classic blues riff',
    technique: 'Play a simple call-and-response with the progression',
    tip: 'Works great with blues pentatonic. Try adding hammer-ons and pull-offs.',
    tab: 'Blues pentatonic patterns'
  },
  'ii-V-I': {
    riffStyle: 'Jazz walking bass',
    technique: 'Use chromatic movement between chord roots',
    tip: 'Classic jazz progression. Try playing chord tones with chromatic passing notes.',
    tab: 'Chord tone melody with chromatic fills'
  },
};

export interface LayerSuggestion {
  scales: string[];
  scaleNotesList: string[][]; // Actual notes for each scale
  capoPosition: number;
  riffStyle: string;
  technique: string;
  tip: string;
  primaryChord: string;
  chordVoicings: string[];
  secondProgression: string;
  secondProgressionChords: string; // Actual chord names (not Roman numerals)
  progressionDescription: string;
  key: string;
}

/**
 * Suggest a layer for a given chord progression
 */
export function suggestLayer(progression: string): LayerSuggestion | null {
  // Parse the progression - could be roman numerals or chord names
  const chords = progression.split(/[\s,/]+/).filter(c => c.trim());
  
  if (chords.length === 0) return null;

  // Get the first chord for scale and capo suggestions
  const firstChord = chords[0];
  const mapping = chordScaleMappings[firstChord];
  const voicings = chordVoicings[firstChord];
  const key = detectKey(firstChord);
  
  if (!mapping) {
    // If we don't have this chord, return a generic suggestion
    return {
      scales: ['Pentatonic Minor', 'Pentatonic Major'],
      scaleNotesList: [['A', 'C', 'D', 'E', 'G'], ['C', 'D', 'E', 'G', 'A']],
      capoPosition: 0,
      riffStyle: 'Simple arpeggio',
      technique: 'Play the chord tones in sequence',
      tip: 'Start with simple arpeggios and gradually add passing notes.',
      primaryChord: firstChord,
      chordVoicings: ['7', 'maj7', 'add9'],
      secondProgression: 'vi-ii-V-I',
      secondProgressionChords: 'Am-Dm-G-C',
      progressionDescription: 'A classic progression that works well with most keys',
      key: key
    };
  }

  // Check if we have a specific progression suggestion
  const progressionKey = chords.slice(0, 3).join('-');
  const progressionSuggestion = progressionSuggestions[progressionKey];
  const secondProgSuggestion = secondProgressions[progressionKey];

  // Get scale notes for each scale
  const scaleNotesList = mapping.scales.map(scaleName => getScaleNotes(scaleName));

  // Convert Roman numeral progression to chord names
  const secondProgressionChords = romanToChords(
    secondProgSuggestion?.progression || 'vi-ii-V-I',
    key
  );

  return {
    scales: mapping.scales,
    scaleNotesList,
    capoPosition: mapping.capo,
    riffStyle: progressionSuggestion?.riffStyle || 'Simple arpeggio',
    technique: progressionSuggestion?.technique || 'Play the chord tones in a flowing pattern',
    tip: progressionSuggestion?.tip || 'Experiment with different rhythmic patterns and note combinations.',
    primaryChord: firstChord,
    chordVoicings: voicings || ['7', 'maj7', 'add9'],
    secondProgression: secondProgSuggestion?.progression || 'vi-ii-V-I',
    secondProgressionChords: secondProgressionChords,
    progressionDescription: secondProgSuggestion?.description || 'A complementary progression to layer on top',
    key: key
  };
}
