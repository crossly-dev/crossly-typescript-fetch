import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSupplyBatchResponse {
  batchId: string;
  units: number;
  labelUrl?: string | null;
  trackingCode?: string | null;
  labelError?: string | null;
  createdAt: string;
}

export function GetVaultMarketSupplyBatchResponseFromJSON(json: any): GetVaultMarketSupplyBatchResponse {
  return GetVaultMarketSupplyBatchResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyBatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'batchId': json['batchId'],
    'units': json['units'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketSupplyBatchResponseToJSON(value?: GetVaultMarketSupplyBatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'batchId': value.batchId,
    'units': value.units,
    'labelUrl': value.labelUrl,
    'trackingCode': value.trackingCode,
    'labelError': value.labelError,
    'createdAt': value.createdAt,
  };
}

