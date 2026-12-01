import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradingOrderPayConfirmRequest {
  paymentIntentId: string;
}

export function CreateVaultMarketGradingOrderPayConfirmRequestFromJSON(json: any): CreateVaultMarketGradingOrderPayConfirmRequest {
  return CreateVaultMarketGradingOrderPayConfirmRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketGradingOrderPayConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderPayConfirmRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'paymentIntentId': json['paymentIntentId'],
  };
}

export function CreateVaultMarketGradingOrderPayConfirmRequestToJSON(value?: CreateVaultMarketGradingOrderPayConfirmRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'paymentIntentId': value.paymentIntentId,
  };
}

