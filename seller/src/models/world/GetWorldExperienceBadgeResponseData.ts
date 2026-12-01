import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceBadgeResponseData,
  CreateWorldExperienceBadgeResponseDataFromJSON,
  CreateWorldExperienceBadgeResponseDataFromJSONTyped,
  CreateWorldExperienceBadgeResponseDataToJSON,
} from './CreateWorldExperienceBadgeResponseData.ts';
import {
  GetWorldExperienceBadgeResponseDataLimits,
  GetWorldExperienceBadgeResponseDataLimitsFromJSON,
  GetWorldExperienceBadgeResponseDataLimitsFromJSONTyped,
  GetWorldExperienceBadgeResponseDataLimitsToJSON,
} from './GetWorldExperienceBadgeResponseDataLimits.ts';

export interface GetWorldExperienceBadgeResponseData {
  badges: Array<CreateWorldExperienceBadgeResponseData>;
  players: number;
  limits: GetWorldExperienceBadgeResponseDataLimits;
}

export function GetWorldExperienceBadgeResponseDataFromJSON(json: any): GetWorldExperienceBadgeResponseData {
  return GetWorldExperienceBadgeResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceBadgeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceBadgeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'badges': ((json['badges'] as Array<any>).map(CreateWorldExperienceBadgeResponseDataFromJSON)),
    'players': json['players'],
    'limits': GetWorldExperienceBadgeResponseDataLimitsFromJSON(json['limits']),
  };
}

export function GetWorldExperienceBadgeResponseDataToJSON(value?: GetWorldExperienceBadgeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'badges': ((value.badges as Array<any>).map(CreateWorldExperienceBadgeResponseDataToJSON)),
    'players': value.players,
    'limits': GetWorldExperienceBadgeResponseDataLimitsToJSON(value.limits),
  };
}

