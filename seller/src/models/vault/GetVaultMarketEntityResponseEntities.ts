import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketEntityResponseEntities {
  id: string;
  legalName: string;
  entityType: string;
  kybStatus: string;
  role: string;
  subaccounts: number;
}

export function GetVaultMarketEntityResponseEntitiesFromJSON(json: any): GetVaultMarketEntityResponseEntities {
  return GetVaultMarketEntityResponseEntitiesFromJSONTyped(json, false);
}

export function GetVaultMarketEntityResponseEntitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityResponseEntities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'legalName': json['legalName'],
    'entityType': json['entityType'],
    'kybStatus': json['kybStatus'],
    'role': json['role'],
    'subaccounts': json['subaccounts'],
  };
}

export function GetVaultMarketEntityResponseEntitiesToJSON(value?: GetVaultMarketEntityResponseEntities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'legalName': value.legalName,
    'entityType': value.entityType,
    'kybStatus': value.kybStatus,
    'role': value.role,
    'subaccounts': value.subaccounts,
  };
}

