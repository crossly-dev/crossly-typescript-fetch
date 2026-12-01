import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceTeamResponseDataYouPermissionsItem,
  GetWorldExperienceTeamResponseDataYouPermissionsItemFromJSON,
  GetWorldExperienceTeamResponseDataYouPermissionsItemFromJSONTyped,
  GetWorldExperienceTeamResponseDataYouPermissionsItemToJSON,
} from './GetWorldExperienceTeamResponseDataYouPermissionsItem.ts';

export interface GetWorldExperienceTeamResponseDataYou {
  role: GetWorldExperienceTeamResponseDataYouRoleEnum;
  permissions: Array<GetWorldExperienceTeamResponseDataYouPermissionsItem>;
}

export enum GetWorldExperienceTeamResponseDataYouRoleEnum {
  Owner = 'owner',
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}

export function GetWorldExperienceTeamResponseDataYouFromJSON(json: any): GetWorldExperienceTeamResponseDataYou {
  return GetWorldExperienceTeamResponseDataYouFromJSONTyped(json, false);
}

export function GetWorldExperienceTeamResponseDataYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceTeamResponseDataYou {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': json['role'],
    'permissions': ((json['permissions'] as Array<any>).map(GetWorldExperienceTeamResponseDataYouPermissionsItemFromJSON)),
  };
}

export function GetWorldExperienceTeamResponseDataYouToJSON(value?: GetWorldExperienceTeamResponseDataYou | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'permissions': ((value.permissions as Array<any>).map(GetWorldExperienceTeamResponseDataYouPermissionsItemToJSON)),
  };
}

