import { useState } from "react";

type Props = {
  text: string;
  maxLength?: number;
};

export default function ReadMore({ text, maxLength = 150 }: Props) {
  const [expanded, setExpanded] = useState(false);

  if (text.length <= maxLength) {
    return <p>{text}</p>;
  }

  return (
    <p>
      {expanded ? text : text.slice(0, maxLength) + "..."}
      <button
        onClick={() => setExpanded(!expanded)}
        className="ml-2 text-blue-400 hover:underline"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </p>
  );
}