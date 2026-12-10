export type WeaponType = "Sword" | "Claymore" | "Polearm" | "Bow" | "Catalyst";

export interface CharacterAscensionMaterial {
  name: string;
  category: string;
  iconUrl: string;
}

export interface CharacterInfo {
  id: string;
  name: string;
  title: string;
  rarity: 4 | 5;
  element: "pyro" | "hydro" | "anemo" | "electro" | "dendro" | "cryo" | "geo" | "none";
  weapon: WeaponType;
  region: string;
  affiliation: string;
  constellation: string;
  birthday: string;
  summary: string;
  loreDescription: string;
  iconUrl?: string;
  ascensionMaterials?: CharacterAscensionMaterial[];
}

export interface WeaponInfo {
  id: string;
  name: string;
  type: WeaponType;
  rarity: 1 | 2 | 3 | 4 | 5;
  baseAtk: number;
  subStat: string;
  passiveName: string;
  passiveDesc: string;
  description: string;
  loreStory?: string;
  iconUrl?: string;
}

export interface FoodIngredient {
  name: string;
  count: number;
  iconUrl?: string;
}

export interface FoodInfo {
  id: string;
  name: string;
  nameEn: string;
  rarity: 1 | 2 | 3 | 4 | 5;
  category: "attack" | "defense" | "recovery" | "adventure" | "other" | string;
  categoryLabel: string;
  effect: string;
  description: string;
  ingredients: FoodIngredient[];
  suspicious?: string;
  delicious?: string;
  iconUrl: string;
}

export interface WorldItemInfo {
  id: string;
  name: string;
  nameEn: string;
  subCategory: string;
  region: string;
  rarity: 1 | 2 | 3 | 4 | 5;
  typeText: string;
  description: string;
  sources: string[];
  iconUrl?: string;
}

export interface MaterialInfo {
  id: string;
  name: string;
  nameEn: string;
  subCategory: string;
  rarity: 1 | 2 | 3 | 4 | 5;
  typeText: string;
  description: string;
  sources: string[];
  iconUrl?: string;
}

export interface QuestItemInfo {
  id: string;
  name: string;
  questName: string;
  chapter: string;
  origin: string;
  description: string;
  historicalSignificance: string;
  iconUrl?: string;
}

export interface ArtifactPiece {
  slot: "flower" | "plume" | "sands" | "goblet" | "circlet" | string;
  slotLabel: string;
  name: string;
  relicText: string;
  description: string;
  story: string;
  iconUrl: string;
}

export interface ArtifactSetInfo {
  id: string;
  name: string;
  nameEn: string;
  rarityList: number[];
  maxRarity: number;
  minRarity: number;
  effect1Pc?: string;
  effect2Pc?: string;
  effect4Pc?: string;
  iconUrl: string;
  pieces: ArtifactPiece[];
}

export interface BossInfo {
  id: string;
  name: string;
  nameEn: string;
  bossKind: "weekly" | "world";
  bossKindLabel: string;
  categoryText: string;
  title: string;
  description: string;
  rewards: string[];
  iconUrl: string;
}
