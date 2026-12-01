import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperiencePlaytestersItem {
  userId: string;
  handle?: string | null;
  displayName?: string | null;
  addedAt: string;
}

export function ListWorldExperiencePlaytestersItemFromJSON(json: any): ListWorldExperiencePlaytestersItem {
  return ListWorldExperiencePlaytestersItemFromJSONTyped(json, false);
}

export function ListWorldExperiencePlaytestersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperiencePlaytestersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'addedAt': json['addedAt'],
  };
}

export function ListWorldExperiencePlaytestersItemToJSON(value?: ListWorldExperiencePlaytestersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'handle': value.handle,
    'displayName': value.displayName,
    'addedAt': value.addedAt,
  };
}

