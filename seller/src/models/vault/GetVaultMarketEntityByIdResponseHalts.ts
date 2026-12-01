import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketEntityByIdResponseHalts {
  id: string;
  subaccountId?: string | null;
  reason: string;
  createdBy?: string | null;
  createdAt: string;
}

export function GetVaultMarketEntityByIdResponseHaltsFromJSON(json: any): GetVaultMarketEntityByIdResponseHalts {
  return GetVaultMarketEntityByIdResponseHaltsFromJSONTyped(json, false);
}

export function GetVaultMarketEntityByIdResponseHaltsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketEntityByIdResponseHalts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
    'reason': json['reason'],
    'createdBy': !exists(json, 'createdBy') ? undefined : json['createdBy'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketEntityByIdResponseHaltsToJSON(value?: GetVaultMarketEntityByIdResponseHalts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'subaccountId': value.subaccountId,
    'reason': value.reason,
    'createdBy': value.createdBy,
    'createdAt': value.createdAt,
  };
}

