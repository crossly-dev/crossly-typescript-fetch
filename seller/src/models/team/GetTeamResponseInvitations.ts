import { exists, mapValues } from '../../runtime.ts';
export interface GetTeamResponseInvitations {
  pending: boolean;
  id: string;
  inviteeEmail: string;
  role: string;
  scopes: Array<string>;
  expiresAt: Date;
  acceptedAt?: Date | null;
  createdAt: Date;
}

export function GetTeamResponseInvitationsFromJSON(json: any): GetTeamResponseInvitations {
  return GetTeamResponseInvitationsFromJSONTyped(json, false);
}

export function GetTeamResponseInvitationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamResponseInvitations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pending': json['pending'],
    'id': json['id'],
    'inviteeEmail': json['inviteeEmail'],
    'role': json['role'],
    'scopes': json['scopes'],
    'expiresAt': (new Date(json['expiresAt'])),
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : (json['acceptedAt'] === null ? null : new Date(json['acceptedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetTeamResponseInvitationsToJSON(value?: GetTeamResponseInvitations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pending': value.pending,
    'id': value.id,
    'inviteeEmail': value.inviteeEmail,
    'role': value.role,
    'scopes': value.scopes,
    'expiresAt': (value.expiresAt.toISOString()),
    'acceptedAt': value.acceptedAt === undefined ? undefined : (value.acceptedAt === null ? null : value.acceptedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

