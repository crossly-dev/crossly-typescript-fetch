import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldFriendInviteResponseData,
  CreateWorldFriendInviteResponseDataFromJSON,
  CreateWorldFriendInviteResponseDataFromJSONTyped,
  CreateWorldFriendInviteResponseDataToJSON,
} from './CreateWorldFriendInviteResponseData.ts';

export interface CreateWorldFriendInviteResponse {
  data: CreateWorldFriendInviteResponseData;
}

export function CreateWorldFriendInviteResponseFromJSON(json: any): CreateWorldFriendInviteResponse {
  return CreateWorldFriendInviteResponseFromJSONTyped(json, false);
}

export function CreateWorldFriendInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFriendInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldFriendInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldFriendInviteResponseToJSON(value?: CreateWorldFriendInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldFriendInviteResponseDataToJSON(value.data),
  };
}

