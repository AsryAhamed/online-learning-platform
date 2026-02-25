import { Link } from 'react-router-dom';
import { HiOutlineBookOpen } from 'react-icons/hi';
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl mb-3">
              <HiOutlineBookOpen className="text-2xl text-primary-400" />
              LearnHub
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Empowering learners worldwide with high-quality, accessible education.
            </p>
            <div className="flex gap-3 mt-4">
              {[FaTwitter, FaLinkedin, FaGithub, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors" aria-label="Social link">
                  <Icon className="text-gray-400 hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Platform', links: [{ to: '/', label: 'Home' }, { to: '/courses', label: 'Browse Courses' }, { to: '/dashboard', label: 'Dashboard' }] },
            { title: 'Categories', links: [{ to: '/courses?category=Development', label: 'Development' }, { to: '/courses?category=Data+Science', label: 'Data Science' }, { to: '/courses?category=Design', label: 'Design' }] },
            { title: 'Account', links: [{ to: '/profile', label: 'Profile' }, { to: '/dashboard', label: 'My Learning' }, { to: '/profile', label: 'Settings' }] },
          ].map((col) => (
            <div key={col.title}>
              <h3 className="text-white font-semibold mb-3">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© 2024 LearnHub. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}