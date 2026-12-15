import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => {
      const next = prev + 1;
      console.log("Count:", next);
      return next;
    });
  };

  const handleDecrement = () => {
    setCount((prev) => {
      if (prev <= 0) return prev;
      const next = prev - 1;
      console.log("Count:", next);
      return next;
    });
  };

  const buttonClass =
    "cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Button Clicked {count} times</h2>
      <div className="flex gap-3">
        <button onClick={handleIncrement} type="button" className={buttonClass}>
          Increment
        </button>
        <button
          onClick={handleDecrement}
          type="button"
          disabled={count === 0}
          className={buttonClass}
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default MyButton;
