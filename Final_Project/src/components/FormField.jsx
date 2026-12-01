import { useId } from "react";

// Label + input (or textarea) pair with an optional hint under the label.
// useId keeps the label/input ids unique even when the same form appears twice.
export default function FormField({ label, hint, multiline = false, ...inputProps }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const Control = multiline ? "textarea" : "input";

  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      <Control id={id} aria-describedby={hintId} {...inputProps} />
    </div>
  );
}
