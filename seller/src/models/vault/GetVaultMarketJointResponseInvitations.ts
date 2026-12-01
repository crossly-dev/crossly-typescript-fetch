import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketJointResponseInvitations {
  id: string;
  name: string;
  rights: string;
  invitedBy: string;
  expiresAt?: string | null;
  members: number;
}

export function GetVaultMarketJointResponseInvitationsFromJSON(json: any): GetVaultMarketJointResponseInvitations {
  return GetVaultMarketJointResponseInvitationsFromJSONTyped(json, false);
}

export function GetVaultMarketJointResponseInvitationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointResponseInvitations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'rights': json['rights'],
    'invitedBy': json['invitedBy'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'members': json['members'],
  };
}

export function GetVaultMarketJointResponseInvitationsToJSON(value?: GetVaultMarketJointResponseInvitations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'rights': value.rights,
    'invitedBy': value.invitedBy,
    'expiresAt': value.expiresAt,
    'members': value.members,
  };
}

