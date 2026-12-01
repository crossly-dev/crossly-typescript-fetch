import { exists, mapValues } from '../../runtime.ts';
export interface GetInboxAssigneeResponseAssignees {
  userId: string;
  displayName?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  /**
   * The business owner (the account the conversations belong to).
   */
  isOwner: boolean;
}

export function GetInboxAssigneeResponseAssigneesFromJSON(json: any): GetInboxAssigneeResponseAssignees {
  return GetInboxAssigneeResponseAssigneesFromJSONTyped(json, false);
}

export function GetInboxAssigneeResponseAssigneesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxAssigneeResponseAssignees {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'isOwner': json['isOwner'],
  };
}

export function GetInboxAssigneeResponseAssigneesToJSON(value?: GetInboxAssigneeResponseAssignees | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'displayName': value.displayName,
    'email': value.email,
    'avatarUrl': value.avatarUrl,
    'isOwner': value.isOwner,
  };
}

