import { exists, mapValues } from '../../runtime.ts';
/**
 * Your place through the Gate this season, when you have cleared it.
 */
export interface GetWorldHuntResponseDataCleared {
  rank: number;
  at: string;
  titled: boolean;
}

export function GetWorldHuntResponseDataClearedFromJSON(json: any): GetWorldHuntResponseDataCleared {
  return GetWorldHuntResponseDataClearedFromJSONTyped(json, false);
}

export function GetWorldHuntResponseDataClearedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHuntResponseDataCleared {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rank': json['rank'],
    'at': json['at'],
    'titled': json['titled'],
  };
}

export function GetWorldHuntResponseDataClearedToJSON(value?: GetWorldHuntResponseDataCleared | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rank': value.rank,
    'at': value.at,
    'titled': value.titled,
  };
}

