import { exists, mapValues } from '../../runtime.ts';
export interface CreatorCardSetResponseDataDraftCosmSingles {
  common: number;
  uncommon: number;
  rare: number;
  legendary: number;
}

export function CreatorCardSetResponseDataDraftCosmSinglesFromJSON(json: any): CreatorCardSetResponseDataDraftCosmSingles {
  return CreatorCardSetResponseDataDraftCosmSinglesFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataDraftCosmSinglesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftCosmSingles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'common': json['common'],
    'uncommon': json['uncommon'],
    'rare': json['rare'],
    'legendary': json['legendary'],
  };
}

export function CreatorCardSetResponseDataDraftCosmSinglesToJSON(value?: CreatorCardSetResponseDataDraftCosmSingles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'common': value.common,
    'uncommon': value.uncommon,
    'rare': value.rare,
    'legendary': value.legendary,
  };
}

