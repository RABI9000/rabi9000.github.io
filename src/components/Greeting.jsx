import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// "Hello" across languages — leading with the ones closest to home.
const greetings = [
  { text: "Hello", lang: "English", dir: "ltr" },
  { text: "مرحباً", lang: "Arabic", dir: "rtl" },
  { text: "नमस्ते", lang: "Hindi", dir: "ltr" },
  { text: "नमस्कार", lang: "Marathi", dir: "ltr" },
  { text: "Bonjour", lang: "French", dir: "ltr" },
  { text: "Hola", lang: "Spanish", dir: "ltr" },
  { text: "こんにちは", lang: "Japanese", dir: "ltr" },
  { text: "안녕하세요", lang: "Korean", dir: "ltr" },
  { text: "你好", lang: "Mandarin", dir: "ltr" },
  { text: "Hallo", lang: "German", dir: "ltr" },
];

export default function Greeting() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setI((p) => (p + 1) % greetings.length), 2300);
    return () => clearInterval(id);
  }, []);

  const g = greetings[i];

  return (
    <div className="greeting" aria-label="Hello in many languages">
      <span className="greeting-wave" aria-hidden="true">
        <span className="led" />
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          className="greeting-word"
          dir={g.dir}
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {g.text}
        </motion.span>
      </AnimatePresence>
      <span className="greeting-sep">/</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={g.lang}
          className="greeting-lang"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {g.lang}
        </motion.span>
      </AnimatePresence>
      <span className="greeting-tail">— I'm</span>
    </div>
  );
}
