import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionOrderBatchResponseResultsItem {
  ok: boolean;
  order: any | null;
  error: any | null;
  clientOrderId?: string | null;
  code?: string | null;
}

export function CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSON(json: any): CreateVaultMarketPredictionOrderBatchResponseResultsItem {
  return CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderBatchResponseResultsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'order': json['order'],
    'error': json['error'],
    'clientOrderId': !exists(json, 'clientOrderId') ? undefined : json['clientOrderId'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function CreateVaultMarketPredictionOrderBatchResponseResultsItemToJSON(value?: CreateVaultMarketPredictionOrderBatchResponseResultsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'order': value.order,
    'error': value.error,
    'clientOrderId': value.clientOrderId,
    'code': value.code,
  };
}

