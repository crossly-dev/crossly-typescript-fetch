import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameResponseDataContestsEntryItem,
  GetWorldGameResponseDataContestsEntryItemFromJSON,
  GetWorldGameResponseDataContestsEntryItemFromJSONTyped,
  GetWorldGameResponseDataContestsEntryItemToJSON,
} from './GetWorldGameResponseDataContestsEntryItem.ts';

export interface GetWorldGameResponseDataContests {
  skill: boolean;
  entry: Array<GetWorldGameResponseDataContestsEntryItem>;
}

export function GetWorldGameResponseDataContestsFromJSON(json: any): GetWorldGameResponseDataContests {
  return GetWorldGameResponseDataContestsFromJSONTyped(json, false);
}

export function GetWorldGameResponseDataContestsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseDataContests {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skill': json['skill'],
    'entry': ((json['entry'] as Array<any>).map(GetWorldGameResponseDataContestsEntryItemFromJSON)),
  };
}

export function GetWorldGameResponseDataContestsToJSON(value?: GetWorldGameResponseDataContests | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skill': value.skill,
    'entry': ((value.entry as Array<any>).map(GetWorldGameResponseDataContestsEntryItemToJSON)),
  };
}

