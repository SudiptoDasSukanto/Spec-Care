import { useState, useEffect } from "react";
import PropTypes from 'prop-types';

const useTypewriter = (text, speed, loop = true) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text?.length) {
        setDisplayText(prevText => prevText + text.charAt(i));
        i++;
      } else {
        if (loop) {
          setDisplayText('');
          i = -1;
        } else {
          clearInterval(typingInterval);
        }
      }
    }, speed);

    return () => {
      clearInterval(typingInterval);
    };
  }, [text, speed, loop]);

  return displayText;
};

const Typewriter = ({ text, speed = 200, loop = true }) => {
  const displayText = useTypewriter(text, speed, loop);

  return <p className="text-gray-400">{displayText}</p>;
};

Typewriter.propTypes = {
  text: PropTypes.string.isRequired,
  speed: PropTypes.number,
  loop: PropTypes.bool
};

export default Typewriter;