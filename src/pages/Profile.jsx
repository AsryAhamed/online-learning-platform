import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import {
  HiOutlineUser, HiOutlineMail, HiOutlinePencil,
  HiOutlineDownload, HiOutlineSun, HiOutlineMoon,
  HiOutlineSave, HiOutlineLink
} from 'react-icons/hi';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Profile() {
  const { user, updateUser, exportProgress, prefs, updatePrefs, enrolled, favorites } = useApp();
  const { theme, toggleTheme } = useTheme();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);
  const [saved, setSaved] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const handleSave = () => {
    updateUser({ ...form, avatarInitials: form.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatarPreview(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));
  const setSocial = (key, val) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, [key]: val } }));

  const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="section-title mb-8">Profile & Settings</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Personal Information</h2>
                {!editing ? (
                  <button onClick={() => setEditing(true)} className="flex items-center gap-2 btn-outline text-sm">
                    <HiOutlinePencil /> Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(false)} className="btn-secondary text-sm">Cancel</button>
                    <button onClick={handleSave} className="btn-primary text-sm flex items-center gap-1">
                      <HiOutlineSave /> Save
                    </button>
                  </div>
                )}
              </div>

              {saved && (
                <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium animate-fade-in">
                  ✓ Profile saved successfully!
                </div>
              )}

              {/* Avatar */}
              <div className="flex items-center gap-6 mb-6">
                <div className="relative">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar" className="w-20 h-20 rounded-full object-cover shadow-md" />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-primary-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
                      {user.avatarInitials}
                    </div>
                  )}
                  {editing && (
                    <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full cursor-pointer text-white text-xs font-medium opacity-0 hover:opacity-100 transition-opacity">
                      Change
                      <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
                    </label>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.email}</p>
                  {editing && <p className="text-xs text-primary-500 mt-1">Click avatar to change photo</p>}
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Full Name</label>
                  {editing ? (
                    <input value={form.name} onChange={e => set('name', e.target.value)} className="input-field" />
                  ) : (
                    <p className="text-gray-900 dark:text-white font-medium">{user.name}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email</label>
                  {editing ? (
                    <input value={form.email} onChange={e => set('email', e.target.value)} className="input-field" type="email" />
                  ) : (
                    <p className="text-gray-900 dark:text-white font-medium">{user.email}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Bio</label>
                  {editing ? (
                    <textarea value={form.bio} onChange={e => set('bio', e.target.value)} rows={3} className="input-field resize-none" />
                  ) : (
                    <p className="text-gray-700 dark:text-gray-300 text-sm">{user.bio}</p>
                  )}
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-1">
                  <HiOutlineLink /> Social Links
                </h3>
                <div className="space-y-2">
                  {[
                    { key: 'twitter', icon: FaTwitter, placeholder: 'twitter.com/username', color: 'text-sky-500' },
                    { key: 'linkedin', icon: FaLinkedin, placeholder: 'linkedin.com/in/username', color: 'text-blue-600' },
                    { key: 'github', icon: FaGithub, placeholder: 'github.com/username', color: 'text-gray-800 dark:text-gray-200' },
                  // eslint-disable-next-line no-unused-vars
                  ].map(({ key, icon: Icon, placeholder, color }) => (
                    <div key={key} className="flex items-center gap-3">
                      <Icon className={`${color} text-lg shrink-0`} />
                      {editing ? (
                        <input
                          value={form.socialLinks?.[key] || ''}
                          onChange={e => setSocial(key, e.target.value)}
                          placeholder={placeholder}
                          className="input-field text-sm"
                        />
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {user.socialLinks?.[key] || <span className="text-gray-400 italic">Not set</span>}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Preferences</h2>
              <div className="space-y-4">
                {/* Theme */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                  <div className="flex items-center gap-3">
                    {theme === 'dark' ? <HiOutlineMoon className="text-primary-400 text-xl" /> : <HiOutlineSun className="text-yellow-500 text-xl" />}
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">Theme</p>
                      <p className="text-xs text-gray-500">{theme === 'dark' ? 'Dark mode active' : 'Light mode active'}</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className={`w-12 h-6 rounded-full transition-colors relative ${theme === 'dark' ? 'bg-primary-600' : 'bg-gray-300'}`}
                    aria-label="Toggle dark mode"
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${theme === 'dark' ? 'left-6' : 'left-0.5'}`} />
                  </button>
                </div>

                {/* Playback Speed */}
                <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
                  <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">Default Playback Speed</p>
                  <div className="flex flex-wrap gap-2">
                    {SPEEDS.map(speed => (
                      <button
                        key={speed}
                        onClick={() => updatePrefs({ playbackSpeed: speed })}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          prefs.playbackSpeed === speed
                            ? 'bg-primary-600 text-white'
                            : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                        }`}
                      >
                        {speed}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Stats */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Your Stats</h3>
              <div className="space-y-3">
                {[
                  { label: 'Courses Enrolled', value: enrolled.length, color: 'text-primary-600' },
                  { label: 'Favorites Saved', value: favorites.length, color: 'text-red-500' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{label}</span>
                    <span className={`font-bold text-lg ${color}`}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Export */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Data Export</h3>
              <p className="text-xs text-gray-500 mb-4">Download all your progress, enrolled courses, and activity data.</p>
              <button onClick={exportProgress} className="btn-primary w-full flex items-center justify-center gap-2 text-sm">
                <HiOutlineDownload /> Export Progress JSON
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}