export class Skill {
  name: string;
  mod: number;
  total: number;
  proficient: boolean;

  constructor(name: string, mod: number, total: number, proficient: boolean) {
    this.name = name;
    this.mod = mod;
    this.total = total;
    this.proficient = proficient;
  }
}

export class CharacterSkills {
  name: string;
  skills: Skill[];

  constructor(name: string, skills: Skill[]) {
    this.name = name;
    this.skills = skills;
  }
}
