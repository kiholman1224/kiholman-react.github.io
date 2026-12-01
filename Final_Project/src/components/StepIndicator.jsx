// Tells the user where they are in the two-step process and what to do.
export default function StepIndicator({ step, instructions }) {
  return (
    <p className="step-indicator">
      <span className="step-badge">Step {step} of 2</span> {instructions}
    </p>
  );
}
