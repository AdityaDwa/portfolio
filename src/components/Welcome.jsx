import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHTS = {
  title: { min: 400, max: 900, default: 400 },
  subtitle: { min: 100, max: 400, default: 100 },
};

function renderText(text, cssClass, baseWeight = 400) {
  const formattedText = [...text].map((eachCharacter, index) => (
    <span
      key={index}
      className={cssClass}
      style={{ fontVariationSettings: `'wght' ${baseWeight}` }}
    >
      {eachCharacter === "" ? "\u00A0" : eachCharacter}
    </span>
  ));

  return formattedText;
}

function handleTextHover(textContainer, textType) {
  if (!textContainer) {
    return () => {};
  }

  const textLetters = textContainer.querySelectorAll("span");
  const textConfig = FONT_WEIGHTS[textType];

  function animateLetter(letter, weight, duration = 0.25) {
    return gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${weight}`,
    });
  }

  function handleMouseMove(event) {
    const { left } = textContainer.getBoundingClientRect();
    const mouseXPosition = event.clientX - left;

    textLetters.forEach((eachLetter) => {
      const { left: letterLeft, width: letterWidth } =
        eachLetter.getBoundingClientRect();

      const distance = Math.abs(
        mouseXPosition - (letterLeft - left + letterWidth / 2)
      );

      const intensity = Math.exp(-(distance ** 2) / 20000);

      animateLetter(
        eachLetter,
        textConfig.min + (textConfig.max - textConfig.min) * intensity
      );
    });
  }

  function handleMouseLeave() {
    textLetters.forEach((eachLetter) =>
      animateLetter(eachLetter, textConfig.default, 0.3)
    );
  }

  textContainer.addEventListener("mousemove", handleMouseMove);
  textContainer.addEventListener("mouseleave", handleMouseLeave);

  return () => {
    textContainer.removeEventListener("mousemove", handleMouseMove);
    textContainer.removeEventListener("mouseleave", handleMouseLeave);
  };
}

export default function Welcome() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(() => {
    const titleCleanup = handleTextHover(titleRef.current, "title");
    const subtitleCleanup = handleTextHover(subtitleRef.current, "subtitle");

    return () => {
      titleCleanup();
      subtitleCleanup();
    };
  }, []);

  return (
    <section id="welcome">
      <p ref={subtitleRef}>
        {renderText(
          "Hey, I'm Aditya! Welcome to my",
          "text-3xl font-georama",
          100
        )}
      </p>
      <h1 ref={titleRef} className="mt-7">
        {renderText("portfolio", "text-9xl italic font-georama")}
      </h1>

      <div className="small-screen">
        <p>This Portfolio is designed for desktop and tablet view only.</p>
      </div>
    </section>
  );
}
