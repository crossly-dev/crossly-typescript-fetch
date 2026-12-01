import { exists, mapValues } from '../../runtime.ts';
import {
  GetReputationMineResponseTop,
  GetReputationMineResponseTopFromJSON,
  GetReputationMineResponseTopFromJSONTyped,
  GetReputationMineResponseTopToJSON,
} from './GetReputationMineResponseTop.ts';
import {
  GetReputationResponseLevels,
  GetReputationResponseLevelsFromJSON,
  GetReputationResponseLevelsFromJSONTyped,
  GetReputationResponseLevelsToJSON,
} from './GetReputationResponseLevels.ts';

export interface GetReputationResponse {
  profile: string;
  name: string;
  levels: GetReputationResponseLevels;
  top?: GetReputationMineResponseTop | null;
}

export function GetReputationResponseFromJSON(json: any): GetReputationResponse {
  return GetReputationResponseFromJSONTyped(json, false);
}

export function GetReputationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReputationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'profile': json['profile'],
    'name': json['name'],
    'levels': GetReputationResponseLevelsFromJSON(json['levels']),
    'top': !exists(json, 'top') ? undefined : GetReputationMineResponseTopFromJSON(json['top']),
  };
}

export function GetReputationResponseToJSON(value?: GetReputationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'profile': value.profile,
    'name': value.name,
    'levels': GetReputationResponseLevelsToJSON(value.levels),
    'top': GetReputationMineResponseTopToJSON(value.top),
  };
}

