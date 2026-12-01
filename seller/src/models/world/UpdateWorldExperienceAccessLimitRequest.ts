import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceAccessLimitRequest {
  crewOnly?: boolean;
  countryMode?: UpdateWorldExperienceAccessLimitRequestCountryModeEnum;
  countries?: Array<string>;
}

export enum UpdateWorldExperienceAccessLimitRequestCountryModeEnum {
  Allow = 'allow',
  All = 'all',
  Block = 'block'
}

export function UpdateWorldExperienceAccessLimitRequestFromJSON(json: any): UpdateWorldExperienceAccessLimitRequest {
  return UpdateWorldExperienceAccessLimitRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceAccessLimitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceAccessLimitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'crewOnly': !exists(json, 'crewOnly') ? undefined : json['crewOnly'],
    'countryMode': !exists(json, 'countryMode') ? undefined : json['countryMode'],
    'countries': !exists(json, 'countries') ? undefined : json['countries'],
  };
}

export function UpdateWorldExperienceAccessLimitRequestToJSON(value?: UpdateWorldExperienceAccessLimitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'crewOnly': value.crewOnly,
    'countryMode': value.countryMode,
    'countries': value.countries,
  };
}

