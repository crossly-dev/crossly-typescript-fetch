import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareBasketBuyRequest {
  amountCents: number;
  practice?: boolean | null;
  maxPremiumBps?: number | null;
  requestId?: any | null;
}

export function CreateVaultMarketShareBasketBuyRequestFromJSON(json: any): CreateVaultMarketShareBasketBuyRequest {
  return CreateVaultMarketShareBasketBuyRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareBasketBuyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareBasketBuyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'practice': !exists(json, 'practice') ? undefined : json['practice'],
    'maxPremiumBps': !exists(json, 'maxPremiumBps') ? undefined : json['maxPremiumBps'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
  };
}

export function CreateVaultMarketShareBasketBuyRequestToJSON(value?: CreateVaultMarketShareBasketBuyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'practice': value.practice,
    'maxPremiumBps': value.maxPremiumBps,
    'requestId': value.requestId,
  };
}

