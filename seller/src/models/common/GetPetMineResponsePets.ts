import { exists, mapValues } from '../../runtime.ts';
export interface GetPetMineResponsePets {
  kind: GetPetMineResponsePetsKindEnum;
  name: string;
  blurb: string;
  owned: boolean;
  earnedAt?: string | null;
  /**
   * How to earn it, in words, and which ways are already done.
   */
  howToEarn: string;
  ways: Array<{ [key: string]: any; }>;
  /**
   * Yours while you hold an NFT whose collection declares it (a `pet` capability) -- not earned, so it goes with the token.
   */
  fromNft?: boolean | null;
}

export enum GetPetMineResponsePetsKindEnum {
  Cat = 'cat',
  Dog = 'dog',
  SlabBot = 'slab_bot'
}

export function GetPetMineResponsePetsFromJSON(json: any): GetPetMineResponsePets {
  return GetPetMineResponsePetsFromJSONTyped(json, false);
}

export function GetPetMineResponsePetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPetMineResponsePets {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'name': json['name'],
    'blurb': json['blurb'],
    'owned': json['owned'],
    'earnedAt': !exists(json, 'earnedAt') ? undefined : json['earnedAt'],
    'howToEarn': json['howToEarn'],
    'ways': json['ways'],
    'fromNft': !exists(json, 'fromNft') ? undefined : json['fromNft'],
  };
}

export function GetPetMineResponsePetsToJSON(value?: GetPetMineResponsePets | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'name': value.name,
    'blurb': value.blurb,
    'owned': value.owned,
    'earnedAt': value.earnedAt,
    'howToEarn': value.howToEarn,
    'ways': value.ways,
    'fromNft': value.fromNft,
  };
}

