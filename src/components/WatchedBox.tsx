import { useState, type ReactNode } from "react";

type WatchedBoxProps = {
  children: ReactNode;
};

const WatchedBox = ({ children }: WatchedBoxProps) => {
  const [isOpen2, setIsOpen2] = useState<boolean>(true);

  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen2((open) => !open)}
      >
        {isOpen2 ? "–" : "+"}
      </button>
      {isOpen2 && children}
    </div>
  );
};

export default WatchedBox;
