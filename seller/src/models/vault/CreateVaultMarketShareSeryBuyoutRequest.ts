import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryBuyoutRequest {
  offerCents: number;
  requestId?: any | null;
}

export function CreateVaultMarketShareSeryBuyoutRequestFromJSON(json: any): CreateVaultMarketShareSeryBuyoutRequest {
  return CreateVaultMarketShareSeryBuyoutRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryBuyoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryBuyoutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offerCents': json['offerCents'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
  };
}

export function CreateVaultMarketShareSeryBuyoutRequestToJSON(value?: CreateVaultMarketShareSeryBuyoutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offerCents': value.offerCents,
    'requestId': value.requestId,
  };
}

