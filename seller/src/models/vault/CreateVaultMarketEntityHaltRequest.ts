import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketEntityHaltRequest {
  reason: string;
  subaccountId?: string | null;
}

export function CreateVaultMarketEntityHaltRequestFromJSON(json: any): CreateVaultMarketEntityHaltRequest {
  return CreateVaultMarketEntityHaltRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityHaltRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityHaltRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'subaccountId': !exists(json, 'subaccountId') ? undefined : json['subaccountId'],
  };
}

export function CreateVaultMarketEntityHaltRequestToJSON(value?: CreateVaultMarketEntityHaltRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'subaccountId': value.subaccountId,
  };
}

