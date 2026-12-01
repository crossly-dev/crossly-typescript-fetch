import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperiencePlaceCollabResponseDataYou {
  role: GetWorldExperiencePlaceCollabResponseDataYouRoleEnum;
  permissions: Array<string>;
}

export enum GetWorldExperiencePlaceCollabResponseDataYouRoleEnum {
  Owner = 'owner',
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}

export function GetWorldExperiencePlaceCollabResponseDataYouFromJSON(json: any): GetWorldExperiencePlaceCollabResponseDataYou {
  return GetWorldExperiencePlaceCollabResponseDataYouFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceCollabResponseDataYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceCollabResponseDataYou {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': json['role'],
    'permissions': json['permissions'],
  };
}

export function GetWorldExperiencePlaceCollabResponseDataYouToJSON(value?: GetWorldExperiencePlaceCollabResponseDataYou | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'permissions': value.permissions,
  };
}

