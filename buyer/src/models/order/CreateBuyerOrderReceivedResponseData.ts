import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOrderReceivedResponseData {
  ok: boolean;
  /**
   * Feedback can now be left on this order.
   */
  canReview: boolean;
  alreadyConfirmed?: boolean | null;
  buyerReceivedAt?: string | null;
}

export function CreateBuyerOrderReceivedResponseDataFromJSON(json: any): CreateBuyerOrderReceivedResponseData {
  return CreateBuyerOrderReceivedResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerOrderReceivedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderReceivedResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'canReview': json['canReview'],
    'alreadyConfirmed': !exists(json, 'alreadyConfirmed') ? undefined : json['alreadyConfirmed'],
    'buyerReceivedAt': !exists(json, 'buyerReceivedAt') ? undefined : json['buyerReceivedAt'],
  };
}

export function CreateBuyerOrderReceivedResponseDataToJSON(value?: CreateBuyerOrderReceivedResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'canReview': value.canReview,
    'alreadyConfirmed': value.alreadyConfirmed,
    'buyerReceivedAt': value.buyerReceivedAt,
  };
}

