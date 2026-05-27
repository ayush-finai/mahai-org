/**
 * Replaces "&" characters with a span that uses a simple sans-serif font
 * while keeping the rest of the text in the original font
 * @param {string} text - The text containing "&" characters
 * @returns {JSX.Element} Text with "&" wrapped in a span with simple font
 */
export function formatAmpersand(text) {
  if (!text || !text.includes('&')) {
    return text;
  }

  const parts = text.split('&');
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 && <span className="font-sans">&</span>}
        </span>
      ))}
    </>
  );
}
