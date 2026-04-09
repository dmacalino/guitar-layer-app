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

// Roman numeral to chord conversion (for common keys)
const romanNumeralMap: Record<string, Record<string, string>> = {
  'C': {
    'I': 'C', 'ii': 'Dm', 'iii': 'Em', 'IV': 'F', 'V': 'G', 'vi': 'Am', 'vii': 'Bdim',
    'i': 'Cm', 'VII': 'Bb', 'VI': 'Ab'
  },
  'G': {
    'I': 'G', 'ii': 'Am', 'iii': 'Bm', 'IV': 'D', 'V': 'A', 'vi': 'Em', 'vii': 'F#dim',
    'i': 'Gm', 'VII': 'F', 'VI': 'Eb'
  },
  'D': {
    'I': 'D', 'ii': 'Em', 'iii': 'F#m', 'IV': 'A', 'V': 'E', 'vi': 'Bm', 'vii': 'C#dim',
    'i': 'Dm', 'VII': 'C', 'VI': 'Bb'
  },
  'A': {
    'I': 'A', 'ii': 'Bm', 'iii': 'C#m', 'IV': 'D', 'V': 'E', 'vi': 'F#m', 'vii': 'G#dim',
    'i': 'Am', 'VII': 'G', 'VI': 'F'
  },
};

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
  capoPosition: number;
  riffStyle: string;
  technique: string;
  tip: string;
  primaryChord: string;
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
  
  if (!mapping) {
    // If we don't have this chord, return a generic suggestion
    return {
      scales: ['Pentatonic Minor', 'Pentatonic Major'],
      capoPosition: 0,
      riffStyle: 'Simple arpeggio',
      technique: 'Play the chord tones in sequence',
      tip: 'Start with simple arpeggios and gradually add passing notes.',
      primaryChord: firstChord
    };
  }

  // Check if we have a specific riff suggestion for this progression pattern
  const progressionKey = chords.slice(0, 3).join('-');
  const progressionSuggestion = progressionSuggestions[progressionKey];

  return {
    scales: mapping.scales,
    capoPosition: mapping.capo,
    riffStyle: progressionSuggestion?.riffStyle || 'Simple arpeggio',
    technique: progressionSuggestion?.technique || 'Play the chord tones in a flowing pattern',
    tip: progressionSuggestion?.tip || 'Experiment with different rhythmic patterns and note combinations.',
    primaryChord: firstChord
  };
}
