import { exists, mapValues } from '../../runtime.ts';
export interface CreatorCardSetResponseDataDraftCosmSupply {
  common?: number | null;
  uncommon?: number | null;
  rare?: number | null;
  legendary?: number | null;
}

export function CreatorCardSetResponseDataDraftCosmSupplyFromJSON(json: any): CreatorCardSetResponseDataDraftCosmSupply {
  return CreatorCardSetResponseDataDraftCosmSupplyFromJSONTyped(json, false);
}

export function CreatorCardSetResponseDataDraftCosmSupplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseDataDraftCosmSupply {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'common': !exists(json, 'common') ? undefined : json['common'],
    'uncommon': !exists(json, 'uncommon') ? undefined : json['uncommon'],
    'rare': !exists(json, 'rare') ? undefined : json['rare'],
    'legendary': !exists(json, 'legendary') ? undefined : json['legendary'],
  };
}

export function CreatorCardSetResponseDataDraftCosmSupplyToJSON(value?: CreatorCardSetResponseDataDraftCosmSupply | null): any {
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

