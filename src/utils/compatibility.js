export const COMPATIBILITY_WEIGHTS = Object.freeze({
  domain: 35,
  skills: 25,
  projectExperience: 15,
  experienceLevel: 10,
  availability: 10,
  location: 5,
});

const normalize = (value = '') => value.toLowerCase().trim();

export function scoreCandidate(project, candidate, weights = COMPATIBILITY_WEIGHTS) {
  const requiredSkills = project?.requiredSkills || [];
  const candidateSkills = candidate?.skills || [];
  const matchedSkills = candidateSkills.filter((skill) => requiredSkills.some((required) => normalize(required.name) === normalize(skill.name)));
  const domain = normalize(project?.domain || project?.category || '');
  const domainExperience = candidate?.domainExperience || [];
  const relevantDomains = domainExperience.filter((item) => normalize(item.domain) === domain);
  const projects = candidate?.previousProjects || [];
  const relevantProjects = projects.filter((item) => normalize(item.domain) === domain);
  const skillScore = requiredSkills.length ? matchedSkills.length / requiredSkills.length : 0.5;
  const domainScore = domainExperience.length ? (relevantDomains.length ? 1 : 0) : 0.5;
  const projectScore = projects.length ? Math.min(1, relevantProjects.length / Math.min(projects.length, 2)) : 0.5;
  const levelRank = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 };
  const experienceRank = { Beginner: 1, 'Entry level': 1, Intermediate: 2, Advanced: 3, Expert: 4, Professional: 3 };
  const candidateExperience = experienceRank[candidate?.experienceLevel] || experienceRank[candidate?.academicYear] || 2;
  const targetExperience = experienceRank[project?.experienceLevel] || Math.max(2, ...requiredSkills.map((skill) => levelRank[skill.level] || 2));
  const levelScore = Math.min(1, candidateExperience / targetExperience);
  const availabilityScore = /available/i.test(candidate?.availability || '') ? 1 : /part-time|capstone/i.test(candidate?.availability || '') ? 0.7 : 0.35;
  const locationScore = candidate?.locationPreference === 'Remote collaboration only' || project?.locationPreference === 'Remote collaboration only'
    ? 1
    : (candidate?.city && project?.location && normalize(candidate.city).split(',')[0] === normalize(project.location).split(',')[0] ? 1 : 0.5);
  const components = { domain: domainScore, skills: skillScore, projectExperience: projectScore, experienceLevel: levelScore, availability: availabilityScore, location: locationScore };
  const totalWeight = Object.values(weights).reduce((sum, value) => sum + value, 0) || 1;
  const matchScore = Math.round(Object.entries(weights).reduce((sum, [key, weight]) => sum + (components[key] || 0) * weight, 0) / totalWeight * 100);
  const reasons = [];
  if (relevantDomains.length) reasons.push(`Domain experience in ${relevantDomains.map((item) => item.domain).join(', ')}`);
  if (matchedSkills.length) reasons.push(`matched skills: ${matchedSkills.map((skill) => skill.name).join(', ')}`);
  if (relevantProjects.length) reasons.push(`relevant projects: ${relevantProjects.map((item) => item.title).join(', ')}`);
  if (!reasons.length) reasons.push('Availability and experience profile align with the project');
  return { matchScore, matchedSkills: matchedSkills.map((skill) => skill.name), commonSkills: matchedSkills.map((skill) => skill.name), domainExperience: relevantDomains, relevantProjects, components, matchReason: reasons.join('; '), matchingInterests: [] };
}
