import { useRef } from "react";

export default function VoiceInput({ setQuery, language }) {
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition not supported");
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.lang = language === "hi" ? "hi-IN" : "en-IN";

    recognitionRef.current.onresult = (event) => {
      setQuery(event.results[0][0].transcript);
    };

    recognitionRef.current.start();
  };

  return (
    <button className="voice-btn" onClick={startListening}>
      🎤 {language === "en" ? "Speak" : "बोलें"}
    </button>
  );
}
