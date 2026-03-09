import { CharacterSkills, Skill } from '../types/characterSkills';
import { CharacterStats, Stat } from '../types/characterStats';

const skillKeys = [
  'acr',
  'ani',
  'arc',
  'ath',
  'dec',
  'his',
  'ins',
  'itm',
  'inv',
  'med',
  'nat',
  'prc',
  'prf',
  'per',
  'rel',
  'slt',
  'ste',
  'sur',
] as const;

type SkillKey = (typeof skillKeys)[number];

const skillNames: Record<SkillKey, string> = {
  acr: 'Acrobacia',
  ani: 'Lidar com Animais',
  arc: 'Arcanismo',
  ath: 'Atletismo',
  dec: 'Enganação',
  his: 'História',
  ins: 'Intuição',
  itm: 'Intimidação',
  inv: 'Investigação',
  med: 'Medicina',
  nat: 'Natureza',
  prc: 'Percepção',
  prf: 'Atuação',
  per: 'Persuasão',
  rel: 'Religião',
  slt: 'Prestidigitação',
  ste: 'Furtividade',
  sur: 'Sobrevivência',
};

export function getCharacterStats(
  apiData: any,
  characterName: string,
): CharacterStats | null {
  const entities = apiData?.data?.folders?.Players?.entities;

  if (!entities) {
    console.error('Players entities not found');
    return null;
  }

  const character = entities.find((entity: any) => entity.name === characterName);

  if (!character) {
    console.error(`Character ${characterName} not found`);
    return null;
  }

  const abilities = character.system?.abilities;

  if (!abilities) {
    console.error('Abilities not found');
    return null;
  }

  const stats: Stat[] = Object.entries(abilities).map(
    ([key, ability]: [string, any]) => ({
      value: ability.value,
      mod: ability.mod,
      save: ability.save.replaceAll('!', ''),
    }),
  );

  return {
    name: character.name,
    stats,
  };
}

export function getCharacterSkills(
  apiData: any,
  characterName: string,
): CharacterSkills | null {
  const entities = apiData?.data?.folders?.Players?.entities;

  if (!entities) {
    console.error('Players entities not found');
    return null;
  }

  const character = entities.find((entity: any) => entity.name === characterName);

  if (!character) {
    console.error(`Character ${characterName} not found`);
    return null;
  }

  const apiSkills = character.system?.skills;

  if (!apiSkills) {
    console.error('Skills not found');
    return null;
  } else {
    console.log(apiSkills);
  }

  const skills: Skill[] = skillKeys.map((key) => {
    const skill = apiSkills[key];
    console.log(
      'Skill => ' +
        key +
        ' Skill Total: ' +
        skill.total +
        ' Skill Proficient: ' +
        skill.proficient,
    );

    return new Skill(skillNames[key], skill.mod, skill.total, skill.proficient === 1);
  });

  return new CharacterSkills(character.name, skills);
}
