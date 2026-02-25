import { useApp } from '../context/AppContext';
import Hero from '../components/home/Hero';
import FeaturedCourses from '../components/home/FeaturedCourses';
import Categories from '../components/home/Categories';
import PopularInstructors from '../components/home/PopularInstructors';
import coursesData from '../data/courses.json';

export default function Home() {
  const { courses } = useApp();

  return (
    <main>
      <Hero />
      <FeaturedCourses courses={courses} />
      <Categories categories={coursesData.categories} />
      <PopularInstructors instructors={coursesData.instructors} />
    </main>
  );
}