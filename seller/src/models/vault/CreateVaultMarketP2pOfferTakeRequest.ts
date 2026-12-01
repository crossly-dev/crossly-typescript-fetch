import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketP2pOfferTakeRequest {
  vaultItemId: string;
  requestId?: string;
}

export function CreateVaultMarketP2pOfferTakeRequestFromJSON(json: any): CreateVaultMarketP2pOfferTakeRequest {
  return CreateVaultMarketP2pOfferTakeRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketP2pOfferTakeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketP2pOfferTakeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
  };
}

export function CreateVaultMarketP2pOfferTakeRequestToJSON(value?: CreateVaultMarketP2pOfferTakeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'requestId': value.requestId,
  };
}

