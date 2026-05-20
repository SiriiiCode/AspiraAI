import { domainProfiles } from "@/data/domainProfiles";
import { domains, questions, traits, type Domain, type QuestionOption, type Trait } from "@/data/questions";

export type TraitScores = Record<Trait, number>;
export type DomainScores = Record<Domain, number>;

export type Result = {
  domain: Domain;
  compatibility: number;
  traitScores: TraitScores;
  domainScores: DomainScores;
  topTraits: Trait[];
  profile: (typeof domainProfiles)[Domain];
};

const emptyTraitScores = (): TraitScores =>
  traits.reduce((scores, trait) => {
    scores[trait] = 0;
    return scores;
  }, {} as TraitScores);

const emptyDomainScores = (): DomainScores =>
  domains.reduce((scores, domain) => {
    scores[domain] = 0;
    return scores;
  }, {} as DomainScores);

export function scoreAnswers(selectedOptionIds: string[]): Result {
  const traitScores = emptyTraitScores();
  const domainScores = emptyDomainScores();
  const selectedOptions = questions
    .flatMap((question) => question.options)
    .filter((option) => selectedOptionIds.includes(option.id));

  selectedOptions.forEach((option: QuestionOption) => {
    Object.entries(option.traits).forEach(([trait, value]) => {
      traitScores[trait as Trait] += value ?? 0;
    });
    Object.entries(option.domains).forEach(([domain, value]) => {
      domainScores[domain as Domain] += value ?? 0;
    });
  });

  const rankedDomains = [...domains].sort((a, b) => domainScores[b] - domainScores[a]);
  const domain = rankedDomains[0];
  const possibleMax = questions.length * 5;
  const rawPercent = Math.round((domainScores[domain] / possibleMax) * 100);
  const compatibility = Math.max(76, Math.min(98, rawPercent + 24));
  const topTraits = [...traits].sort((a, b) => traitScores[b] - traitScores[a]).slice(0, 3);

  return {
    domain,
    compatibility,
    traitScores,
    domainScores,
    topTraits,
    profile: domainProfiles[domain]
  };
}
