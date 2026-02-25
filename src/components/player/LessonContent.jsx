import { HiOutlineDownload, HiOutlineBookmark } from 'react-icons/hi';

const NOTES = {
  default: `## Lesson Notes

Welcome to this lesson! Here are the key concepts covered:

### Key Takeaways
- Understand the foundational concepts introduced in this lesson
- Apply the techniques to real-world scenarios  
- Practice with the exercises provided below

### Code Examples
\`\`\`javascript
// Example from this lesson
const example = () => {
  console.log("Learning in action!");
};
\`\`\`

### Resources
- Official documentation
- Practice exercises
- Community forum thread

### Next Steps
Complete the quiz below and move on to the next lesson when ready.`,
};

export default function LessonContent({ lesson }) {
  if (!lesson) return null;

  const renderMarkdown = (text) => {
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-gray-900 dark:text-white mt-6 mb-3">{line.slice(3)}</h2>;
        if (line.startsWith('### ')) return <h3 key={i} className="text-base font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2">{line.slice(4)}</h3>;
        if (line.startsWith('- ')) return <li key={i} className="text-gray-600 dark:text-gray-400 ml-4 mb-1 text-sm">{line.slice(2)}</li>;
        if (line.startsWith('```')) return null;
        if (line.trim() === '') return <br key={i} />;
        return <p key={i} className="text-gray-600 dark:text-gray-400 text-sm mb-2 leading-relaxed">{line}</p>;
      });
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 dark:text-white">{lesson.title}</h3>
        <div className="flex gap-2">
          <button className="btn-secondary !py-1.5 !px-3 text-xs flex items-center gap-1">
            <HiOutlineBookmark /> Save
          </button>
          <button className="btn-secondary !py-1.5 !px-3 text-xs flex items-center gap-1">
            <HiOutlineDownload /> Resources
          </button>
        </div>
      </div>
      <div className="prose prose-sm max-w-none">
        <ul className="list-none space-y-1">
          {renderMarkdown(NOTES.default)}
        </ul>
      </div>
    </div>
  );
}