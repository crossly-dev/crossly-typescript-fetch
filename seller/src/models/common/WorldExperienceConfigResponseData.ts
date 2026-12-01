import { exists, mapValues } from '../../runtime.ts';
import {
  WorldExperienceConfigResponseDataRules,
  WorldExperienceConfigResponseDataRulesFromJSON,
  WorldExperienceConfigResponseDataRulesFromJSONTyped,
  WorldExperienceConfigResponseDataRulesToJSON,
} from './WorldExperienceConfigResponseDataRules.ts';

export interface WorldExperienceConfigResponseData {
  version: number;
  values: { [key: string]: any; };
  rules: Array<WorldExperienceConfigResponseDataRules>;
  updatedAt?: string | null;
  bytes: number;
}

export function WorldExperienceConfigResponseDataFromJSON(json: any): WorldExperienceConfigResponseData {
  return WorldExperienceConfigResponseDataFromJSONTyped(json, false);
}

export function WorldExperienceConfigResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceConfigResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'values': json['values'],
    'rules': ((json['rules'] as Array<any>).map(WorldExperienceConfigResponseDataRulesFromJSON)),
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'bytes': json['bytes'],
  };
}

export function WorldExperienceConfigResponseDataToJSON(value?: WorldExperienceConfigResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'values': value.values,
    'rules': ((value.rules as Array<any>).map(WorldExperienceConfigResponseDataRulesToJSON)),
    'updatedAt': value.updatedAt,
    'bytes': value.bytes,
  };
}

