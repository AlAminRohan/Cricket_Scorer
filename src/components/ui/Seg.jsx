export default function Seg({ options, value, onChange }) {
  return (
    <div className="flex rounded-full border border-ring bg-glass p-1 shadow-well">
      {options.map(([key, label]) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`flex-1 rounded-full px-2 py-[11px] font-semibold transition-colors ${
            value === key ? 'bg-gradient-to-b from-pale to-blue1 text-[#06141B] shadow-pill' : 'text-ink'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
