import { exists, mapValues } from '../../runtime.ts';
import {
  IdName,
  IdNameFromJSON,
  IdNameFromJSONTyped,
  IdNameToJSON,
} from '../common/IdName.ts';

export interface GetWorldExperienceAccessLimitResponseData {
  ownerCrew?: IdName | null;
  /**
   * The crew only its members may join with; null = no crew limit.
   */
  crewId?: string | null;
  countryMode: GetWorldExperienceAccessLimitResponseDataCountryModeEnum;
  /**
   * ISO 3166-1 alpha-2, upper-case. Empty when countryMode is 'all'.
   */
  countries: Array<string>;
}

export enum GetWorldExperienceAccessLimitResponseDataCountryModeEnum {
  Allow = 'allow',
  All = 'all',
  Block = 'block'
}

export function GetWorldExperienceAccessLimitResponseDataFromJSON(json: any): GetWorldExperienceAccessLimitResponseData {
  return GetWorldExperienceAccessLimitResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceAccessLimitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAccessLimitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownerCrew': !exists(json, 'ownerCrew') ? undefined : IdNameFromJSON(json['ownerCrew']),
    'crewId': !exists(json, 'crewId') ? undefined : json['crewId'],
    'countryMode': json['countryMode'],
    'countries': json['countries'],
  };
}

export function GetWorldExperienceAccessLimitResponseDataToJSON(value?: GetWorldExperienceAccessLimitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownerCrew': IdNameToJSON(value.ownerCrew),
    'crewId': value.crewId,
    'countryMode': value.countryMode,
    'countries': value.countries,
  };
}

