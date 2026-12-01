import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCustomerSendCouponRequestQuick,
  CreateCustomerSendCouponRequestQuickFromJSON,
  CreateCustomerSendCouponRequestQuickFromJSONTyped,
  CreateCustomerSendCouponRequestQuickToJSON,
} from './CreateCustomerSendCouponRequestQuick.ts';

export interface CreateCustomerSendCouponRequest {
  /**
   * The buyer's thread; omitted = the code is made, not sent.
   */
  conversationId?: string;
  /**
   * A single-use copy of this code of yours.
   */
  discountCodeId?: string;
  quick?: CreateCustomerSendCouponRequestQuick;
  /**
   * With discountCodeId: end sooner.
   */
  expiresDays?: number;
  /**
   * `{code}` and `{expires}` are filled in.
   */
  message?: string;
}

export function CreateCustomerSendCouponRequestFromJSON(json: any): CreateCustomerSendCouponRequest {
  return CreateCustomerSendCouponRequestFromJSONTyped(json, false);
}

export function CreateCustomerSendCouponRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerSendCouponRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'conversationId': !exists(json, 'conversationId') ? undefined : json['conversationId'],
    'discountCodeId': !exists(json, 'discountCodeId') ? undefined : json['discountCodeId'],
    'quick': !exists(json, 'quick') ? undefined : CreateCustomerSendCouponRequestQuickFromJSON(json['quick']),
    'expiresDays': !exists(json, 'expiresDays') ? undefined : json['expiresDays'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateCustomerSendCouponRequestToJSON(value?: CreateCustomerSendCouponRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'conversationId': value.conversationId,
    'discountCodeId': value.discountCodeId,
    'quick': CreateCustomerSendCouponRequestQuickToJSON(value.quick),
    'expiresDays': value.expiresDays,
    'message': value.message,
  };
}

