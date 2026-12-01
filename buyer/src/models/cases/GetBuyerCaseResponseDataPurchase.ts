import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCaseResponseDataPurchase {
  id: string;
  buyerPaidCents: number;
  status: string;
  refundStatus?: string | null;
  refundAmountCents?: number | null;
}

export function GetBuyerCaseResponseDataPurchaseFromJSON(json: any): GetBuyerCaseResponseDataPurchase {
  return GetBuyerCaseResponseDataPurchaseFromJSONTyped(json, false);
}

export function GetBuyerCaseResponseDataPurchaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseDataPurchase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'buyerPaidCents': json['buyerPaidCents'],
    'status': json['status'],
    'refundStatus': !exists(json, 'refundStatus') ? undefined : json['refundStatus'],
    'refundAmountCents': !exists(json, 'refundAmountCents') ? undefined : json['refundAmountCents'],
  };
}

export function GetBuyerCaseResponseDataPurchaseToJSON(value?: GetBuyerCaseResponseDataPurchase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'buyerPaidCents': value.buyerPaidCents,
    'status': value.status,
    'refundStatus': value.refundStatus,
    'refundAmountCents': value.refundAmountCents,
  };
}

