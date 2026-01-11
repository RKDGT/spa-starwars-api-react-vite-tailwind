interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search films...' }: SearchBarProps) {
  return (
    <div className="w-full max-w-md mx-auto">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-sw-dark border border-saber-yellow/30 rounded-lg
                  text-saber-yellow placeholder-gray-600
                  focus:outline-none focus:border-saber-yellow focus:ring-1 focus:ring-saber-yellow/50
                  transition-all"
      />
    </div>
  );
}
