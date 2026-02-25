import { Link } from 'react-router-dom';
import { HiOutlineCode, HiOutlineChartBar, HiOutlineColorSwatch } from 'react-icons/hi';

const ICONS = {
  code: HiOutlineCode,
  chart: HiOutlineChartBar,
  palette: HiOutlineColorSwatch,
};

export default function Categories({ categories }) {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Explore Categories</h2>
          <p className="section-subtitle">Find the perfect course for your learning goals</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const Icon = ICONS[cat.icon] || HiOutlineCode;
            return (
              <Link
                key={cat.id}
                to={`/courses?category=${encodeURIComponent(cat.name)}`}
                className="group card card-hover p-8 text-center"
              >
                <div className={`inline-flex p-4 rounded-2xl ${cat.color} mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon className="text-3xl" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-1">{cat.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{cat.count} Courses</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}