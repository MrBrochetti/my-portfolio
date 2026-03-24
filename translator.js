// Spanish to English dictionary
const dictionary = {
  // Greetings & Basics
  "hola": "hello",
  "adiós": "goodbye",
  "adios": "goodbye",
  "por favor": "please",
  "gracias": "thank you",
  "de nada": "you're welcome",
  "sí": "yes",
  "si": "yes",
  "no": "no",
  "buenos días": "good morning",
  "buenos dias": "good morning",
  "buenas tardes": "good afternoon",
  "buenas noches": "good night",
  "hasta luego": "see you later",
  "hasta mañana": "see you tomorrow",
  "hasta manana": "see you tomorrow",
  "lo siento": "I'm sorry",
  "perdón": "excuse me",
  "perdon": "excuse me",
  "con permiso": "excuse me",
  "muchas gracias": "thank you very much",

  // Common phrases
  "¿cómo estás?": "how are you?",
  "cómo estás": "how are you",
  "como estás": "how are you",
  "como estas": "how are you",
  "¿cómo está?": "how are you? (formal)",
  "¿qué tal?": "how's it going?",
  "que tal": "how's it going",
  "me llamo": "my name is",
  "¿cómo te llamas?": "what is your name?",
  "como te llamas": "what is your name",
  "mucho gusto": "nice to meet you",
  "¿cuánto cuesta?": "how much does it cost?",
  "cuanto cuesta": "how much does it cost",
  "no entiendo": "I don't understand",
  "no hablo inglés": "I don't speak English",
  "no hablo ingles": "I don't speak English",
  "¿hablas español?": "do you speak Spanish?",
  "hablas español": "do you speak Spanish",
  "hablas espanol": "do you speak Spanish",
  "¿dónde está?": "where is it?",
  "donde está": "where is",
  "donde esta": "where is",
  "¿qué hora es?": "what time is it?",
  "que hora es": "what time is it",
  "tengo hambre": "I'm hungry",
  "tengo sed": "I'm thirsty",
  "necesito ayuda": "I need help",
  "¿puedes ayudarme?": "can you help me?",
  "puedes ayudarme": "can you help me",
  "buen provecho": "enjoy your meal",
  "te quiero": "I love you",
  "te amo": "I love you",

  // Pronouns
  "yo": "I",
  "tú": "you",
  "tu": "you",
  "él": "he",
  "el": "the",
  "ella": "she",
  "nosotros": "we",
  "ellos": "they",
  "ellas": "they (feminine)",
  "usted": "you (formal)",
  "ustedes": "you all",

  // Common verbs
  "ser": "to be",
  "estar": "to be",
  "tener": "to have",
  "hacer": "to do/make",
  "ir": "to go",
  "venir": "to come",
  "decir": "to say",
  "poder": "to be able to",
  "querer": "to want",
  "saber": "to know",
  "comer": "to eat",
  "beber": "to drink",
  "hablar": "to speak",
  "trabajar": "to work",
  "vivir": "to live",
  "dormir": "to sleep",
  "leer": "to read",
  "escribir": "to write",
  "comprar": "to buy",
  "vender": "to sell",

  // Common conjugations
  "soy": "I am",
  "eres": "you are",
  "es": "is",
  "somos": "we are",
  "son": "they are",
  "estoy": "I am",
  "estás": "you are",
  "está": "is",
  "estamos": "we are",
  "están": "they are",
  "tengo": "I have",
  "tienes": "you have",
  "tiene": "has",
  "tenemos": "we have",
  "tienen": "they have",
  "voy": "I go",
  "vas": "you go",
  "va": "goes",
  "vamos": "we go/let's go",
  "van": "they go",
  "quiero": "I want",
  "puedo": "I can",
  "necesito": "I need",
  "hago": "I do/make",
  "como": "I eat",
  "hablo": "I speak",

  // Nouns
  "casa": "house",
  "agua": "water",
  "comida": "food",
  "amigo": "friend",
  "amiga": "friend (feminine)",
  "familia": "family",
  "trabajo": "work",
  "escuela": "school",
  "libro": "book",
  "ciudad": "city",
  "país": "country",
  "pais": "country",
  "tiempo": "time/weather",
  "día": "day",
  "dia": "day",
  "noche": "night",
  "hombre": "man",
  "mujer": "woman",
  "niño": "boy/child",
  "nino": "boy/child",
  "niña": "girl",
  "nina": "girl",
  "perro": "dog",
  "gato": "cat",
  "coche": "car",
  "carro": "car",
  "dinero": "money",
  "tienda": "store",
  "restaurante": "restaurant",
  "baño": "bathroom",
  "bano": "bathroom",
  "hospital": "hospital",
  "calle": "street",
  "mesa": "table",
  "silla": "chair",
  "puerta": "door",
  "ventana": "window",
  "teléfono": "phone",
  "telefono": "phone",
  "computadora": "computer",

  // Adjectives
  "bueno": "good",
  "malo": "bad",
  "grande": "big",
  "pequeño": "small",
  "pequeno": "small",
  "bonito": "pretty",
  "feo": "ugly",
  "nuevo": "new",
  "viejo": "old",
  "joven": "young",
  "rápido": "fast",
  "rapido": "fast",
  "lento": "slow",
  "caliente": "hot",
  "frío": "cold",
  "frio": "cold",
  "feliz": "happy",
  "triste": "sad",
  "fácil": "easy",
  "facil": "easy",
  "difícil": "difficult",
  "dificil": "difficult",

  // Numbers
  "uno": "one",
  "dos": "two",
  "tres": "three",
  "cuatro": "four",
  "cinco": "five",
  "seis": "six",
  "siete": "seven",
  "ocho": "eight",
  "nueve": "nine",
  "diez": "ten",
  "cien": "hundred",
  "mil": "thousand",

  // Time & Days
  "hoy": "today",
  "mañana": "tomorrow",
  "manana": "tomorrow",
  "ayer": "yesterday",
  "lunes": "Monday",
  "martes": "Tuesday",
  "miércoles": "Wednesday",
  "miercoles": "Wednesday",
  "jueves": "Thursday",
  "viernes": "Friday",
  "sábado": "Saturday",
  "sabado": "Saturday",
  "domingo": "Sunday",

  // Prepositions & Connectors
  "en": "in",
  "con": "with",
  "sin": "without",
  "para": "for",
  "por": "for/by",
  "de": "of/from",
  "a": "to",
  "y": "and",
  "o": "or",
  "pero": "but",
  "porque": "because",
  "muy": "very",
  "también": "also",
  "tambien": "also",
  "siempre": "always",
  "nunca": "never",
  "aquí": "here",
  "aqui": "here",
  "allí": "there",
  "alli": "there",

  // Question words
  "qué": "what",
  "que": "what/that",
  "quién": "who",
  "quien": "who",
  "dónde": "where",
  "donde": "where",
  "cuándo": "when",
  "cuando": "when",
  "cómo": "how",
  "como": "how/like",
  "por qué": "why",
  "cuánto": "how much",
  "cuanto": "how much"
};

// Common phrases to display
const commonPhrases = [
  { spanish: "Hola, ¿cómo estás?", english: "Hello, how are you?" },
  { spanish: "Buenos días", english: "Good morning" },
  { spanish: "¿Cuánto cuesta?", english: "How much does it cost?" },
  { spanish: "No entiendo", english: "I don't understand" },
  { spanish: "¿Dónde está el baño?", english: "Where is the bathroom?" },
  { spanish: "Necesito ayuda", english: "I need help" },
  { spanish: "Mucho gusto", english: "Nice to meet you" },
  { spanish: "Hasta luego", english: "See you later" },
  { spanish: "Tengo hambre", english: "I'm hungry" },
  { spanish: "Muchas gracias", english: "Thank you very much" },
  { spanish: "¿Hablas español?", english: "Do you speak Spanish?" },
  { spanish: "Me llamo...", english: "My name is..." }
];

// Direction: true = Spanish->English, false = English->Spanish
let spanishToEnglish = true;

// Build reverse dictionary for English->Spanish
const reverseDictionary = {};
for (const [spanish, english] of Object.entries(dictionary)) {
  const lowerEng = english.toLowerCase();
  if (!reverseDictionary[lowerEng]) {
    reverseDictionary[lowerEng] = spanish;
  }
}

function translate() {
  const input = spanishToEnglish
    ? document.getElementById("spanish-input").value
    : document.getElementById("english-output").value;
  const output = spanishToEnglish
    ? document.getElementById("english-output")
    : document.getElementById("spanish-input");

  if (!input.trim()) {
    output.value = "";
    return;
  }

  const dict = spanishToEnglish ? dictionary : reverseDictionary;
  const result = translateText(input, dict);
  output.value = result;
}

function translateText(text, dict) {
  const lowerText = text.toLowerCase().trim();

  // Try full text match first
  if (dict[lowerText]) {
    return matchCase(text, dict[lowerText]);
  }

  // Split into sentences by punctuation
  const sentences = text.split(/([.!?¿¡]+)/);
  const translatedSentences = [];

  for (let i = 0; i < sentences.length; i++) {
    const segment = sentences[i];

    // Keep punctuation as-is
    if (/^[.!?¿¡]+$/.test(segment)) {
      translatedSentences.push(segment);
      continue;
    }

    if (!segment.trim()) {
      translatedSentences.push(segment);
      continue;
    }

    translatedSentences.push(translateSentence(segment, dict));
  }

  return translatedSentences.join("");
}

function translateSentence(sentence, dict) {
  const words = sentence.trim().split(/\s+/);
  const translated = [];
  let i = 0;

  while (i < words.length) {
    let matched = false;

    // Try matching longest phrases first (up to 4 words)
    for (let len = Math.min(4, words.length - i); len > 1; len--) {
      const phrase = words.slice(i, i + len).join(" ");
      const cleanPhrase = cleanWord(phrase).toLowerCase();

      if (dict[cleanPhrase]) {
        const result = matchCase(phrase, dict[cleanPhrase]);
        translated.push(result);
        i += len;
        matched = true;
        break;
      }
    }

    if (!matched) {
      const word = words[i];
      const clean = cleanWord(word).toLowerCase();
      const punctuation = extractPunctuation(word);

      if (dict[clean]) {
        translated.push(matchCase(word, dict[clean]) + punctuation.after);
      } else {
        // Keep unknown words as-is
        translated.push(word);
      }
      i++;
    }
  }

  return translated.join(" ");
}

function cleanWord(word) {
  return word.replace(/^[¿¡"'(]+/, "").replace(/[.!?,;:"')]+$/, "");
}

function extractPunctuation(word) {
  const afterMatch = word.match(/[.!?,;:"')]+$/);
  return {
    after: afterMatch ? afterMatch[0] : ""
  };
}

function matchCase(original, translated) {
  const cleanOriginal = cleanWord(original);
  if (cleanOriginal === cleanOriginal.toUpperCase() && cleanOriginal.length > 1) {
    return translated.toUpperCase();
  }
  if (cleanOriginal[0] === cleanOriginal[0].toUpperCase()) {
    return translated.charAt(0).toUpperCase() + translated.slice(1);
  }
  return translated;
}

function clearAll() {
  document.getElementById("spanish-input").value = "";
  document.getElementById("english-output").value = "";
}

function swapLanguages() {
  spanishToEnglish = !spanishToEnglish;
  const spanishPanel = document.querySelector(".translator-panel:first-child label");
  const englishPanel = document.querySelector(".translator-panel:last-child label");
  const spanishInput = document.getElementById("spanish-input");
  const englishOutput = document.getElementById("english-output");

  if (spanishToEnglish) {
    spanishPanel.textContent = "Spanish";
    englishPanel.textContent = "English";
    spanishInput.readOnly = false;
    spanishInput.placeholder = "Type Spanish text here...";
    englishOutput.readOnly = true;
    englishOutput.placeholder = "Translation will appear here...";
  } else {
    spanishPanel.textContent = "English";
    englishPanel.textContent = "Spanish";
    spanishInput.readOnly = true;
    spanishInput.placeholder = "Translation will appear here...";
    englishOutput.readOnly = false;
    englishOutput.placeholder = "Type English text here...";
  }

  // Swap current text
  const temp = spanishInput.value;
  spanishInput.value = englishOutput.value;
  englishOutput.value = temp;
}

// Populate common phrases on load
document.addEventListener("DOMContentLoaded", function() {
  const grid = document.getElementById("phrases-grid");
  commonPhrases.forEach(function(phrase) {
    const card = document.createElement("div");
    card.className = "phrase-card";
    card.innerHTML =
      '<div class="spanish">' + escapeHtml(phrase.spanish) + '</div>' +
      '<div class="english">' + escapeHtml(phrase.english) + '</div>';
    card.addEventListener("click", function() {
      if (spanishToEnglish) {
        document.getElementById("spanish-input").value = phrase.spanish;
      } else {
        document.getElementById("english-output").value = phrase.english;
      }
      translate();
    });
    grid.appendChild(card);
  });
});

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
