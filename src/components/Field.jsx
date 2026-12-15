/** Champ de formulaire avec libellé et message d'erreur accessibles. */
export default function Field({ label, error, children }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span className="field__label">{label}</span>
      {children}
      {error && <span className="field__error" role="alert">{error}</span>}
    </label>
  );
}
