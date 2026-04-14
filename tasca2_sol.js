const app = document.getElementById('app');
const root = ReactDOM.createRoot(app);
root.render(<SyncedInputs />);

function SyncedInputs() {
  const [text, setText] = React.useState('');

  return (
    <>
      <Input label="First input" text={text} onTextChange={setText} />
      <Input label="Second input" text={text} onTextChange={setText} />
    </>
  );
}

function Input({ label, text, onTextChange }) {
  return (
    <label>
      {label}
      {' '}
      <input
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
      />
    </label>
  );
}
