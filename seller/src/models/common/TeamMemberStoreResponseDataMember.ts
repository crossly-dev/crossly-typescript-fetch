import { exists, mapValues } from '../../runtime.ts';
export interface TeamMemberStoreResponseDataMember {
  id: string;
  memberUserId: string;
  email?: string | null;
  displayName?: string | null;
  role: string;
}

export function TeamMemberStoreResponseDataMemberFromJSON(json: any): TeamMemberStoreResponseDataMember {
  return TeamMemberStoreResponseDataMemberFromJSONTyped(json, false);
}

export function TeamMemberStoreResponseDataMemberFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponseDataMember {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'memberUserId': json['memberUserId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'role': json['role'],
  };
}

export function TeamMemberStoreResponseDataMemberToJSON(value?: TeamMemberStoreResponseDataMember | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'memberUserId': value.memberUserId,
    'email': value.email,
    'displayName': value.displayName,
    'role': value.role,
  };
}

