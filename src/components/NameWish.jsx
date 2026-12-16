import { useEffect, useId, useRef, useState } from "react";
import { romanticWishes, valentineWishes } from "../data";
import { ArrowLeft, Heart, Refresh, Sparkles } from "./Icons";

const MAX_NAME = 26;

const cleanName = (value) =>
  value.replace(/\s+/g, " ").trim().slice(0, MAX_NAME);

export default function NameWish({ onCelebrate, occasion }) {
  const [draft, setDraft] = useState("");
  const [person, setPerson] = useState("");
  const [wishIndex, setWishIndex] = useState(0);
  const [focusOnEdit, setFocusOnEdit] = useState(false);
  const inputRef = useRef(null);
  const lastIndex = useRef(-1);
  const inputId = useId();
  const wishes = occasion === "valentine" ? valentineWishes : romanticWishes;

  useEffect(() => {
    if (focusOnEdit && inputRef.current) {
      inputRef.current.focus();
      setFocusOnEdit(false);
    }
  }, [focusOnEdit]);

  const drawWish = () => {
    let next = Math.floor(Math.random() * wishes.length);
    if (wishes.length > 1 && next === lastIndex.current) {
      next = (next + 1) % wishes.length;
    }
    lastIndex.current = next;
    setWishIndex(next);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = cleanName(draft);
    if (!cleaned) {
      inputRef.current?.focus();
      return;
    }
    setDraft(cleaned);
    setPerson(cleaned);
    drawWish();
    onCelebrate?.();
  };

  const anotherWish = () => {
    drawWish();
    onCelebrate?.();
  };

  const changeName = () => {
    setPerson("");
    setFocusOnEdit(true);
  };

  const wish = wishes[wishIndex];

  return (
    <div className="namewish reveal">
      <span className="tape tape-namewish-left" aria-hidden="true" />
      <span className="tape tape-namewish-right" aria-hidden="true" />

      <div className="namewish-head">
        <div className="namewish-head-copy">
          <p className="namewish-kicker">
            <Sparkles />
            The name game
          </p>
          <h3 className="namewish-title">
            Who should this wish be <em>for?</em>
          </h3>
          <p className="namewish-copy">
            {occasion === "valentine"
              ? "Type their name for a Valentine wish with Hindi/Hinglish romance, shayari, or a playful punchline — made just for them."
              : "Type their name and I’ll write something sweet, a little romantic, and completely theirs. No account, no email — just a name and a bit of mush."}
          </p>
        </div>

        <span className="wax-seal namewish-seal" aria-hidden="true">
          <Heart />
        </span>
      </div>

      {person ? (
        <div
          className="namewish-result"
          key={`${person}-${wishIndex}`}
          role="status"
          aria-live="polite"
        >
          <p className="namewish-for">A wish, written just for</p>
          <h4 className="namewish-name">{person}</h4>
          <blockquote className="namewish-quote">
            {wish.text.replace(/\{name\}/g, person)}
          </blockquote>
          <p className="namewish-tag">— {wish.tag}</p>

          <div className="namewish-actions">
            <button type="button" className="btn btn-ink" onClick={anotherWish}>
              <Refresh />
              Another wish
            </button>
            <button
              type="button"
              className="btn namewish-change"
              onClick={changeName}
            >
              <ArrowLeft />
              Change the name
            </button>
          </div>
        </div>
      ) : (
        <>
          <form className="namewish-form" onSubmit={handleSubmit}>
            <div className="namewish-field">
              <label className="namewish-label" htmlFor={inputId}>
                Their name
              </label>
              <input
                ref={inputRef}
                id={inputId}
                className="namewish-input"
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="e.g. Vedika"
                maxLength={MAX_NAME}
                autoComplete="off"
                spellCheck="false"
                required
              />
            </div>
            <button type="submit" className="btn btn-ink">
              <Heart />
              Write the wish
            </button>
          </form>
          <p className="namewish-hint">
            {occasion === "valentine"
              ? "Dil se sweet, thoda funny, and only slightly over the top."
              : "Sweet, romantic, and only slightly over the top."}
          </p>
        </>
      )}
    </div>
  );
}
