import { exists, mapValues } from '../../runtime.ts';
export interface CreateReturnRequest {
  orderId: string;
  reasonCode?: CreateReturnRequestReasonCodeEnum;
  /**
   * Cents the seller keeps from the refund. null clears it.
   */
  restockingFeeCents?: number | null;
  refundOnReceipt?: boolean;
  reason?: string;
}

export enum CreateReturnRequestReasonCodeEnum {
  Other = 'other',
  ChangedMind = 'changed_mind',
  NotAsDescribed = 'not_as_described',
  WrongSize = 'wrong_size',
  DamagedInTransit = 'damaged_in_transit',
  CounterfeitClaim = 'counterfeit_claim'
}

export function CreateReturnRequestFromJSON(json: any): CreateReturnRequest {
  return CreateReturnRequestFromJSONTyped(json, false);
}

export function CreateReturnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderId': json['orderId'],
    'reasonCode': !exists(json, 'reasonCode') ? undefined : json['reasonCode'],
    'restockingFeeCents': !exists(json, 'restockingFeeCents') ? undefined : json['restockingFeeCents'],
    'refundOnReceipt': !exists(json, 'refundOnReceipt') ? undefined : json['refundOnReceipt'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateReturnRequestToJSON(value?: CreateReturnRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderId': value.orderId,
    'reasonCode': value.reasonCode,
    'restockingFeeCents': value.restockingFeeCents,
    'refundOnReceipt': value.refundOnReceipt,
    'reason': value.reason,
  };
}

