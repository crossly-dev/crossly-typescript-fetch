import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldFriendInviteRequest {
  slug: string;
}

export function CreateWorldFriendInviteRequestFromJSON(json: any): CreateWorldFriendInviteRequest {
  return CreateWorldFriendInviteRequestFromJSONTyped(json, false);
}

export function CreateWorldFriendInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldFriendInviteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
  };
}

export function CreateWorldFriendInviteRequestToJSON(value?: CreateWorldFriendInviteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
  };
}

