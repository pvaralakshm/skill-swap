import { useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import SkillForm from './components/SkillForm.jsx';
import Skills from './components/Skills.jsx';
import { skills as starterSkills } from './data/skills.js';
import './App.css';

const STORAGE_KEY = 'skillswap-students';

function readProfiles() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];
  const profiles = JSON.parse(saved);
  if (!Array.isArray(profiles)) throw new Error('Saved profiles have an unexpected format.');
  return profiles;
}

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All skills');
  const [profiles, setProfiles] = useState([]);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      setProfiles(readProfiles());
    } catch {
      setStorageError('We couldn’t read your saved profiles from this browser. You can still explore skills.');
    }
  }, []);

  const allSkills = useMemo(
    () => [
      ...starterSkills,
      ...profiles.map((profile) => ({
        id: `community-${profile.id}`,
        name: profile.teach,
        category: 'Community',
        description: `Also looking to learn: ${profile.learn}.`,
        mentor: profile.name,
        initials: profile.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'S',
        color: 'mint',
        icon: '✳',
        level: 'Community swap',
        isCommunity: true,
      })),
    ],
    [profiles],
  );

  const categories = useMemo(
    () => [...new Set(allSkills.map((skill) => skill.category))],
    [allSkills],
  );

  const filteredSkills = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return allSkills.filter((skill) => {
      const matchesSearch = skill.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = category === 'All skills' || skill.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [allSkills, search, category]);

  function saveProfile(profile) {
    try {
      const nextProfiles = [...profiles, profile];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfiles));
      setProfiles(nextProfiles);
      return { ok: true, name: profile.name.trim() };
    } catch {
      return { ok: false, error: 'We couldn’t save your details in this browser. Please check your browser storage settings and try again.' };
    }
  }

  function resetFilters() {
    setSearch('');
    setCategory('All skills');
  }

  return (
    <>
      <Navbar />
      <main>
        {storageError && <p className="storage-notice page-shell" role="status">{storageError}</p>}
        <Hero memberCount={profiles.length} />
        <Skills
          skills={filteredSkills}
          categories={categories}
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          onReset={resetFilters}
        />
        <SkillForm onSaveProfile={saveProfile} />
      </main>
      <Footer />
    </>
  );
}
