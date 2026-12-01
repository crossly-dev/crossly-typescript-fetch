import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketEntityResponseInvitations {
  entityId: string;
  legalName: string;
  role: string;
}

export function GetVaultMarketEntityResponseInvitationsFromJSON(json: any): GetVaultMarketEntityResponseInvitations {
  return GetVaultMarketEntityResponseInvitationsFromJSONTyped(json, false);
}

export function GetVaultMarketEntityResponseInvitationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityResponseInvitations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entityId': json['entityId'],
    'legalName': json['legalName'],
    'role': json['role'],
  };
}

export function GetVaultMarketEntityResponseInvitationsToJSON(value?: GetVaultMarketEntityResponseInvitations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entityId': value.entityId,
    'legalName': value.legalName,
    'role': value.role,
  };
}

