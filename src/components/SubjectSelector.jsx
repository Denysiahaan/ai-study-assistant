import { getSubjects } from '../utils/systemPrompt';

const SubjectSelector = ({ value, onChange }) => {
  const subjects = getSubjects();

  return (
    <div className="flex items-center space-x-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Subject:
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field py-1.5 text-sm"
      >
        {subjects.map((subject) => (
          <option key={subject.value} value={subject.value}>
            {subject.icon} {subject.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SubjectSelector;
