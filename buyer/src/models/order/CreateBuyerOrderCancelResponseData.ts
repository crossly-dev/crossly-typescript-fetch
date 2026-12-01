import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOrderCancelResponseData {
  ok: boolean;
  /**
   * false only for an order paid entirely with credit, which has no card charge to refund.
   */
  refunded: boolean;
}

export function CreateBuyerOrderCancelResponseDataFromJSON(json: any): CreateBuyerOrderCancelResponseData {
  return CreateBuyerOrderCancelResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerOrderCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderCancelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'refunded': json['refunded'],
  };
}

export function CreateBuyerOrderCancelResponseDataToJSON(value?: CreateBuyerOrderCancelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'refunded': value.refunded,
  };
}

