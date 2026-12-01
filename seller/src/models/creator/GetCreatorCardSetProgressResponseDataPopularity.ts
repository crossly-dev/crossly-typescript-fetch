import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCardSetProgressResponseDataPopularity {
  holders: number;
  packsOpened: number;
  resales: number;
}

export function GetCreatorCardSetProgressResponseDataPopularityFromJSON(json: any): GetCreatorCardSetProgressResponseDataPopularity {
  return GetCreatorCardSetProgressResponseDataPopularityFromJSONTyped(json, false);
}

export function GetCreatorCardSetProgressResponseDataPopularityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCardSetProgressResponseDataPopularity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holders': json['holders'],
    'packsOpened': json['packsOpened'],
    'resales': json['resales'],
  };
}

export function GetCreatorCardSetProgressResponseDataPopularityToJSON(value?: GetCreatorCardSetProgressResponseDataPopularity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holders': value.holders,
    'packsOpened': value.packsOpened,
    'resales': value.resales,
  };
}

