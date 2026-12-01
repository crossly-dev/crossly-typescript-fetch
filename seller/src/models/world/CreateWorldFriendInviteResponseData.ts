import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldFriendInviteResponseData {
  invited: boolean;
}

export function CreateWorldFriendInviteResponseDataFromJSON(json: any): CreateWorldFriendInviteResponseData {
  return CreateWorldFriendInviteResponseDataFromJSONTyped(json, false);
}

export function CreateWorldFriendInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFriendInviteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invited': json['invited'],
  };
}

export function CreateWorldFriendInviteResponseDataToJSON(value?: CreateWorldFriendInviteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invited': value.invited,
  };
}

