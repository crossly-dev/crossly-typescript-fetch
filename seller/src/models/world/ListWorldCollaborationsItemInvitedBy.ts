import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldCollaborationsItemInvitedBy {
  displayName?: string | null;
  userId: string;
  handle?: string | null;
}

export function ListWorldCollaborationsItemInvitedByFromJSON(json: any): ListWorldCollaborationsItemInvitedBy {
  return ListWorldCollaborationsItemInvitedByFromJSONTyped(json, false);
}

export function ListWorldCollaborationsItemInvitedByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCollaborationsItemInvitedBy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'userId': json['userId'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
  };
}

export function ListWorldCollaborationsItemInvitedByToJSON(value?: ListWorldCollaborationsItemInvitedBy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'displayName': value.displayName,
    'userId': value.userId,
    'handle': value.handle,
  };
}

