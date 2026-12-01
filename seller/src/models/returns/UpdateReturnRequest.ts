import { exists, mapValues } from '../../runtime.ts';
export interface UpdateReturnRequest {
  reasonCode?: UpdateReturnRequestReasonCodeEnum;
  /**
   * Cents the seller keeps from the refund. null clears it.
   */
  restockingFeeCents?: number | null;
  refundOnReceipt?: boolean;
  status?: UpdateReturnRequestStatusEnum;
  reason?: string;
  notes?: string;
  restockedToInventoryItemId?: string | null;
}

export enum UpdateReturnRequestReasonCodeEnum {
  Other = 'other',
  ChangedMind = 'changed_mind',
  NotAsDescribed = 'not_as_described',
  WrongSize = 'wrong_size',
  DamagedInTransit = 'damaged_in_transit',
  CounterfeitClaim = 'counterfeit_claim'
}/**
*/
export enum UpdateReturnRequestStatusEnum {
  Cancelled = 'cancelled',
  Requested = 'requested',
  Received = 'received',
  Damaged = 'damaged',
  Inspected = 'inspected',
  InTransit = 'in_transit',
  Restocked = 'restocked',
  Resold = 'resold'
}

export function UpdateReturnRequestFromJSON(json: any): UpdateReturnRequest {
  return UpdateReturnRequestFromJSONTyped(json, false);
}

export function UpdateReturnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateReturnRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reasonCode': !exists(json, 'reasonCode') ? undefined : json['reasonCode'],
    'restockingFeeCents': !exists(json, 'restockingFeeCents') ? undefined : json['restockingFeeCents'],
    'refundOnReceipt': !exists(json, 'refundOnReceipt') ? undefined : json['refundOnReceipt'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'restockedToInventoryItemId': !exists(json, 'restockedToInventoryItemId') ? undefined : json['restockedToInventoryItemId'],
  };
}

export function UpdateReturnRequestToJSON(value?: UpdateReturnRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reasonCode': value.reasonCode,
    'restockingFeeCents': value.restockingFeeCents,
    'refundOnReceipt': value.refundOnReceipt,
    'status': value.status,
    'reason': value.reason,
    'notes': value.notes,
    'restockedToInventoryItemId': value.restockedToInventoryItemId,
  };
}

