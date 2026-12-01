import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceOrderedItem {
  key: string;
  value: number;
  rank?: number | null;
  updatedAt: string;
}

export function GetWorldExperienceOrderedItemFromJSON(json: any): GetWorldExperienceOrderedItem {
  return GetWorldExperienceOrderedItemFromJSONTyped(json, false);
}

export function GetWorldExperienceOrderedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceOrderedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'value': json['value'],
    'rank': !exists(json, 'rank') ? undefined : json['rank'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetWorldExperienceOrderedItemToJSON(value?: GetWorldExperienceOrderedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'value': value.value,
    'rank': value.rank,
    'updatedAt': value.updatedAt,
  };
}

