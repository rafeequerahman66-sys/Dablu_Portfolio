import { Fragment } from "react";

/** Splits copy into masked words; <Motion /> raises them line by line. */
export function Words({ children }: { children: string }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      <span className="word">
        <span>{word}</span>
      </span>{" "}
    </Fragment>
  ));
}
