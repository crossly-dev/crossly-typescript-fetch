import { exists, mapValues } from '../../runtime.ts';
export interface GetAssigneeResponseMembers {
  /**
   * team_members.id: what an assignment stores.
   */
  memberId: string;
  userId: string;
  name?: string | null;
  email?: string | null;
  role: string;
  /**
   * The caller's own seat.
   */
  isMe: boolean;
}

export function GetAssigneeResponseMembersFromJSON(json: any): GetAssigneeResponseMembers {
  return GetAssigneeResponseMembersFromJSONTyped(json, false);
}

export function GetAssigneeResponseMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAssigneeResponseMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'memberId': json['memberId'],
    'userId': json['userId'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'role': json['role'],
    'isMe': json['isMe'],
  };
}

export function GetAssigneeResponseMembersToJSON(value?: GetAssigneeResponseMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'memberId': value.memberId,
    'userId': value.userId,
    'name': value.name,
    'email': value.email,
    'role': value.role,
    'isMe': value.isMe,
  };
}

