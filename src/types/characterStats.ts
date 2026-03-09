export class Stat {
  value: number;
  mod: number;
  save: number;

  constructor(value: number, mod: number, save: number) {
    this.value = value;
    this.mod = mod;
    this.save = save;
  }
}

export class CharacterStats {
  name: string;
  stats: Stat[];

  constructor(name: string, stats: Stat[]) {
    this.name = name;
    this.stats = stats;
  }
}
