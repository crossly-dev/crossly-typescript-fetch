import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradingOrderPayResponse {
  status: string;
  clientSecret?: string;
  paymentIntentId?: string;
}

export function CreateVaultMarketGradingOrderPayResponseFromJSON(json: any): CreateVaultMarketGradingOrderPayResponse {
  return CreateVaultMarketGradingOrderPayResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketGradingOrderPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderPayResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'paymentIntentId': !exists(json, 'paymentIntentId') ? undefined : json['paymentIntentId'],
  };
}

export function CreateVaultMarketGradingOrderPayResponseToJSON(value?: CreateVaultMarketGradingOrderPayResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'clientSecret': value.clientSecret,
    'paymentIntentId': value.paymentIntentId,
  };
}

