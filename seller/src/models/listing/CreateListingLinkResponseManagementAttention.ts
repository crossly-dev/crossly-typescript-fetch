import { exists, mapValues } from '../../runtime.ts';
/**
 * Oldest failed/expired command, surfaced to the seller.
 */
export interface CreateListingLinkResponseManagementAttention {
  commandId: string;
  type: CreateListingLinkResponseManagementAttentionTypeEnum;
  state: CreateListingLinkResponseManagementAttentionStateEnum;
  reason?: string | null;
}

export enum CreateListingLinkResponseManagementAttentionTypeEnum {
  Relist = 'relist',
  Delist = 'delist',
  Update = 'update',
  SubmitTracking = 'submit_tracking',
  RemoveTracking = 'remove_tracking',
  CancelOrder = 'cancel_order',
  RefundOrder = 'refund_order',
  MessageBuyer = 'message_buyer'
}/**
*/
export enum CreateListingLinkResponseManagementAttentionStateEnum {
  Expired = 'expired',
  Pending = 'pending',
  Completed = 'completed',
  Cancelled = 'cancelled',
  Failed = 'failed',
  Acked = 'acked'
}

export function CreateListingLinkResponseManagementAttentionFromJSON(json: any): CreateListingLinkResponseManagementAttention {
  return CreateListingLinkResponseManagementAttentionFromJSONTyped(json, false);
}

export function CreateListingLinkResponseManagementAttentionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkResponseManagementAttention {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'commandId': json['commandId'],
    'type': json['type'],
    'state': json['state'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateListingLinkResponseManagementAttentionToJSON(value?: CreateListingLinkResponseManagementAttention | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'commandId': value.commandId,
    'type': value.type,
    'state': value.state,
    'reason': value.reason,
  };
}

