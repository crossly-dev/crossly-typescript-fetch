import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryRequest {
  vaultItemId: string;
  retainedShares?: number | null;
  minRaiseShares?: number | null;
  days?: number | null;
  reserveCents?: number | null;
  requestId?: any | null;
}

export function CreateVaultMarketShareSeryRequestFromJSON(json: any): CreateVaultMarketShareSeryRequest {
  return CreateVaultMarketShareSeryRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'retainedShares': !exists(json, 'retainedShares') ? undefined : json['retainedShares'],
    'minRaiseShares': !exists(json, 'minRaiseShares') ? undefined : json['minRaiseShares'],
    'days': !exists(json, 'days') ? undefined : json['days'],
    'reserveCents': !exists(json, 'reserveCents') ? undefined : json['reserveCents'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
  };
}

export function CreateVaultMarketShareSeryRequestToJSON(value?: CreateVaultMarketShareSeryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'retainedShares': value.retainedShares,
    'minRaiseShares': value.minRaiseShares,
    'days': value.days,
    'reserveCents': value.reserveCents,
    'requestId': value.requestId,
  };
}

