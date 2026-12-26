import { useMemo, useState } from 'react';
import { Clock, Github, MapPin, Send, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader } from '../../components/common/PageHeader';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Card } from '../../components/common/Card';
import { Modal } from '../../components/common/Modal';

const distanceBetween = (from, to) => {
  if (!from || !to) return null;
  const radians = (value) => value * Math.PI / 180;
  const dLat = radians(to.lat - from.lat);
  const dLng = radians(to.lng - from.lng);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(from.lat)) * Math.cos(radians(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const MatchesPage = () => {
  const { currentUser, projects, getSmartMatches, sendRequest } = useApp();
  const [projectId, setProjectId] = useState(projects.find((project) => project.leadId === currentUser.id)?.id || projects[0]?.id || '');
  const [skill, setSkill] = useState('');
  const [domain, setDomain] = useState('All');
  const [role, setRole] = useState('All');
  const [location, setLocation] = useState('Anywhere in the world');
  const [maxDistance, setMaxDistance] = useState(50);
  const [sort, setSort] = useState('compatibility');
  const [candidate, setCandidate] = useState(null);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const project = projects.find((item) => item.id === projectId);
  const matches = useMemo(() => {
    const result = getSmartMatches(projectId).filter(({ student }) => {
      if (skill && !student.skills.some((item) => item.name.toLowerCase().includes(skill.toLowerCase()))) return false;
      if (domain !== 'All' && !(student.domainExperience || []).some((item) => item.domain === domain)) return false;
      if (role !== 'All' && !(student.preferredRoles || []).some((item) => item.toLowerCase().includes(role.toLowerCase()))) return false;
      if (location === 'Remote collaboration only' && student.locationPreference !== location) return false;
      const origin = currentUser.coordinates;
      if (location === 'Same city' && student.city?.split(',')[0] !== currentUser.city?.split(',')[0]) return false;
      if (location === 'Same state' && student.city?.split(',').at(-1)?.trim() !== currentUser.city?.split(',').at(-1)?.trim()) return false;
      if (location === 'Within selected distance') {
        const distance = distanceBetween(origin, student.coordinates);
        if (distance === null || distance > maxDistance) return false;
      }
      return true;
    });
    return result.sort((a, b) => sort === 'experience' ? (b.student.completedProjectsCount || 0) - (a.student.completedProjectsCount || 0) : sort === 'location' ? (a.student.city || '').localeCompare(b.student.city || '') : b.matchScore - a.matchScore);
  }, [getSmartMatches, projectId, skill, domain, role, location, sort, project, maxDistance, currentUser]);
  const invite = (event) => {
    event.preventDefault();
    if (!candidate || !project) return;
    sendRequest({ projectId, receiverId: candidate.student.id, roleRequested: project.openRoles?.[0] || 'Project Collaborator', message, type: 'invite' });
    setNotice(`Invitation sent to ${candidate.student.name}.`);
    setCandidate(null);
  };

  return <div className="space-y-6">
    <PageHeader title="Find your teammates" description="Compare skills, domain experience, project history, availability, and optional location preferences." breadcrumbs={[{ label: 'Teammate', href: '/dashboard' }, { label: 'Discovery' }]} />
    <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-950"><strong>How compatibility works:</strong> Domain 35% · Skills 25% · Project experience 15% · Experience level 10% · Availability 10% · Location 5%. Scores are explainable compatibility estimates, not a guarantee of success.</div>
    {notice && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
      <label className="text-xs font-semibold">Project<select className="mt-1 w-full rounded-lg border p-2 font-normal" value={projectId} onChange={(e) => setProjectId(e.target.value)}>{projects.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <label className="text-xs font-semibold">Required skill<input className="mt-1 w-full rounded-lg border p-2 font-normal" placeholder="Java, React…" value={skill} onChange={(e) => setSkill(e.target.value)} /></label>
      <label className="text-xs font-semibold">Domain experience<select className="mt-1 w-full rounded-lg border p-2 font-normal" value={domain} onChange={(e) => setDomain(e.target.value)}>{['All', 'Banking', 'Healthcare', 'FinTech', 'Education', 'E-commerce', 'Artificial Intelligence', 'SaaS', 'Cybersecurity'].map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="text-xs font-semibold">Preferred role<select className="mt-1 w-full rounded-lg border p-2 font-normal" value={role} onChange={(e) => setRole(e.target.value)}>{['All', 'Frontend', 'Backend', 'Full-stack', 'Data', 'Design', 'AI', 'Security'].map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="text-xs font-semibold">Location preference <span className="font-normal text-slate-400">(optional)</span><select className="mt-1 w-full rounded-lg border p-2 font-normal" value={location} onChange={(e) => setLocation(e.target.value)}>{['Anywhere in the world', 'Same city', 'Within selected distance', 'Same state', 'Remote collaboration only'].map((item) => <option key={item}>{item}</option>)}</select>{location === 'Within selected distance' && <span className="mt-1 flex items-center gap-2 font-normal"><input type="number" min="1" max="20000" className="w-24 rounded border p-1" value={maxDistance} onChange={(e) => setMaxDistance(Number(e.target.value))} aria-label="Maximum distance in kilometers" />km</span>}</label>
      <label className="text-xs font-semibold">Sort by<select className="mt-1 w-full rounded-lg border p-2 font-normal" value={sort} onChange={(e) => setSort(e.target.value)}><option value="compatibility">Compatibility</option><option value="experience">Project experience</option><option value="location">Location</option></select></label>
    </div>
    <div className="space-y-4">{matches.length ? matches.map(({ student, matchScore, matchReason, matchedSkills, domainExperience, relevantProjects }) => <Card key={student.id} className="p-5">
      <div className="flex flex-col justify-between gap-4 md:flex-row"><div className="flex gap-4"><img src={student.avatar} alt="" className="h-14 w-14 rounded-full object-cover" /><div><div className="flex flex-wrap items-center gap-2"><h2 className="font-bold text-slate-900">{student.name}</h2><Badge variant="emerald"><Sparkles className="mr-1 h-3 w-3" />{matchScore}% compatible</Badge></div><p className="mt-1 text-sm text-slate-600">{student.department} · {student.experienceLevel || student.academicYear}</p><p className="mt-2 max-w-3xl text-sm text-slate-700">{student.bio}</p></div></div><Button size="sm" onClick={() => { setCandidate({ student, matchScore }); setMessage(`Hi ${student.name}, let's discuss collaborating on ${project?.title}.`); }} icon={<Send className="h-4 w-4" />}>Invite to project</Button></div>
      <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{matchReason}</p>
      <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2"><div><strong className="text-slate-800">Matched skills</strong><p className="mt-1 text-slate-600">{matchedSkills?.length ? matchedSkills.join(', ') : 'No direct skill overlap yet'}</p></div><div><strong className="text-slate-800">Domain experience</strong><p className="mt-1 text-slate-600">{domainExperience?.length ? domainExperience.map((item) => item.domain).join(', ') : 'No matching domain listed'}</p></div></div>
      {!!relevantProjects?.length && <div className="mt-3 text-sm"><strong className="text-slate-800">Relevant previous projects</strong><ul className="mt-1 list-inside list-disc text-slate-600">{relevantProjects.map((item) => <li key={item.title}>{item.title} — {item.contribution} ({item.status})</li>)}</ul></div>}
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500"><span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{student.availability}</span><span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{student.city || 'Location not shared'}</span>{student.githubUrl && <a className="inline-flex items-center gap-1 text-indigo-700" href={student.githubUrl} target="_blank" rel="noreferrer"><Github className="h-3 w-3" />GitHub</a>}</div>
    </Card>) : <div className="rounded-xl border bg-white p-8 text-center text-sm text-slate-500">No teammates match these filters. Try a broader skill, domain, or location preference.</div>}</div>
    {candidate && <Modal isOpen onClose={() => setCandidate(null)} title={`Invite ${candidate.student.name}`} description={project?.title}><form onSubmit={invite} className="space-y-4"><label className="block text-sm font-medium">Invitation note<textarea required rows={4} className="mt-1 w-full rounded-lg border p-3" value={message} onChange={(e) => setMessage(e.target.value)} /></label><div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => setCandidate(null)}>Cancel</Button><Button type="submit">Send invitation</Button></div></form></Modal>}
  </div>;
};
