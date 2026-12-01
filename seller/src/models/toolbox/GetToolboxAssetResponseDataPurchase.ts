import { exists, mapValues } from '../../runtime.ts';
export interface GetToolboxAssetResponseDataPurchase {
  id: string;
  status: string;
  paidAt?: string | null;
  refundableUntil?: string | null;
}

export function GetToolboxAssetResponseDataPurchaseFromJSON(json: any): GetToolboxAssetResponseDataPurchase {
  return GetToolboxAssetResponseDataPurchaseFromJSONTyped(json, false);
}

export function GetToolboxAssetResponseDataPurchaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetResponseDataPurchase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'paidAt': !exists(json, 'paidAt') ? undefined : json['paidAt'],
    'refundableUntil': !exists(json, 'refundableUntil') ? undefined : json['refundableUntil'],
  };
}

export function GetToolboxAssetResponseDataPurchaseToJSON(value?: GetToolboxAssetResponseDataPurchase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'paidAt': value.paidAt,
    'refundableUntil': value.refundableUntil,
  };
}

