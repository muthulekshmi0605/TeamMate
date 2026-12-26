import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { useApp } from '../../context/AppContext';

export const RegisterPage = () => {
  const { registerProfile } = useApp();
  const navigate = useNavigate();
  const [type, setType] = useState('Student');
  const [form, setForm] = useState({ name: '', email: '', collegeEmail: '', role: '' });
  const [error, setError] = useState('');
  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.email.includes('@')) { setError('Enter your name and a valid professional or college email.'); return; }
    const registered = registerProfile({ name: form.name, email: form.email, accountType: type, department: form.role || (type === 'Student' ? 'Student' : 'Independent professional'), collegeEmail: type === 'Student' ? form.collegeEmail : '', collegeEmailVerified: false, professionalEmailVerified: false });
    if (!registered) { setError('That email already has a profile. Sign in with that address instead.'); return; }
    navigate('/dashboard');
  };
  return <div><div className="mb-6"><h2 className="text-xl font-bold text-slate-900">Create your Teammate account</h2><p className="mt-1 text-xs text-slate-500">Connect with collaborators across disciplines and industries.</p></div>
    {error && <p role="alert" className="mb-4 rounded-lg bg-rose-50 p-3 text-xs text-rose-700">{error}</p>}
    <form onSubmit={submit} className="space-y-4"><fieldset><legend className="mb-2 text-xs font-semibold text-slate-700">I'm joining as</legend><div className="grid grid-cols-2 gap-2">{[['Student', GraduationCap], ['Professional', BriefcaseBusiness]].map(([label, Icon]) => <button key={label} type="button" onClick={() => setType(label)} className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm ${type === label ? 'border-indigo-500 bg-indigo-50 text-indigo-800' : 'border-slate-200'}`}><Icon className="h-4 w-4" />{label}</button>)}</div></fieldset>
      <label className="block text-xs font-semibold">Full name<input required className="mt-1 w-full rounded-lg border p-2.5 text-sm font-normal" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
      <label className="block text-xs font-semibold">{type === 'Student' ? 'Professional or college email' : 'Professional email'}<input type="email" required className="mt-1 w-full rounded-lg border p-2.5 text-sm font-normal" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
      {type === 'Student' && <label className="block text-xs font-semibold">College email for optional student verification<input type="email" className="mt-1 w-full rounded-lg border p-2.5 text-sm font-normal" placeholder="you@university.edu" value={form.collegeEmail} onChange={(e) => setForm({ ...form, collegeEmail: e.target.value })} /></label>}
      <label className="block text-xs font-semibold">{type === 'Student' ? 'Field of study' : 'Profession or primary role'}<input className="mt-1 w-full rounded-lg border p-2.5 text-sm font-normal" placeholder={type === 'Student' ? 'Computer Science' : 'Backend Developer'} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} /></label>
      <p className="text-xs text-slate-500">This frontend demo stores your profile in this browser. Email verification will be connected to the backend later.</p>
      <Button type="submit" className="w-full" icon={<ArrowRight className="h-4 w-4" />}>Create account</Button>
    </form><p className="mt-6 text-center text-xs text-slate-600">Already have an account? <Link to="/login" className="font-semibold text-indigo-600">Sign in</Link></p></div>;
};
