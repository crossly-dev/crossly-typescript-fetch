import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStaffPostingRequestWhitelist {
  mode: CreateWorldStaffPostingRequestWhitelistModeEnum;
  userIds?: Array<string>;
}

export enum CreateWorldStaffPostingRequestWhitelistModeEnum {
  Team = 'team',
  Anyone = 'anyone',
  People = 'people'
}

export function CreateWorldStaffPostingRequestWhitelistFromJSON(json: any): CreateWorldStaffPostingRequestWhitelist {
  return CreateWorldStaffPostingRequestWhitelistFromJSONTyped(json, false);
}

export function CreateWorldStaffPostingRequestWhitelistFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestWhitelist {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'userIds': !exists(json, 'userIds') ? undefined : json['userIds'],
  };
}

export function CreateWorldStaffPostingRequestWhitelistToJSON(value?: CreateWorldStaffPostingRequestWhitelist | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'userIds': value.userIds,
  };
}

