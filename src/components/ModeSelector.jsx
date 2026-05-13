import { getModes } from '../utils/systemPrompt';

const ModeSelector = ({ value, onChange }) => {
  const modes = getModes();

  return (
    <div className="flex items-center space-x-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Mode:
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field py-1.5 text-sm"
      >
        {modes.map((mode) => (
          <option key={mode.value} value={mode.value}>
            {mode.icon} {mode.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ModeSelector;
