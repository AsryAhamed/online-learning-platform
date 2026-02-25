const variants = {
  primary: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300',
  green: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
  yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
  red: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300',
  gray: 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400',
  blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
  purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
};

const difficultyVariant = { Beginner: 'green', Intermediate: 'yellow', Advanced: 'red' };

export default function Badge({ label, variant = 'gray', difficulty = null, className = '' }) {
  const v = difficulty ? difficultyVariant[difficulty] || 'gray' : variant;
  return (
    <span className={`tag ${variants[v]} ${className}`}>
      {difficulty || label}
    </span>
  );
}