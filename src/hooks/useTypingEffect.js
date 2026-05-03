import { useEffect, useState } from "react";

function useTypingEffect(words, typingSpeed = 80, deletingSpeed = 45, pause = 1200) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const delay = isDeleting ? deletingSpeed : typingSpeed;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && text === currentWord) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && text === "") {
          setIsDeleting(false);
          setWordIndex((index) => (index + 1) % words.length);
          return;
        }

        const nextLength = isDeleting ? text.length - 1 : text.length + 1;
        setText(currentWord.slice(0, nextLength));
      },
      !isDeleting && text === currentWord ? pause : delay
    );

    return () => clearTimeout(timeout);
  }, [deletingSpeed, isDeleting, pause, text, typingSpeed, wordIndex, words]);

  return text;
}

export default useTypingEffect;
