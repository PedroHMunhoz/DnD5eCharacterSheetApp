type Stat = {
  value: number;
  mod: number;
};

type CharacterStats = {
  name: string;
  stats: Stat[];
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

  const stats: Stat[] = [
    { value: abilities.str.value, mod: abilities.str.mod },
    { value: abilities.dex.value, mod: abilities.dex.mod },
    { value: abilities.con.value, mod: abilities.con.mod },
    { value: abilities.int.value, mod: abilities.int.mod },
    { value: abilities.wis.value, mod: abilities.wis.mod },
    { value: abilities.cha.value, mod: abilities.cha.mod },
  ];

  return {
    name: character.name,
    stats,
  };
}
