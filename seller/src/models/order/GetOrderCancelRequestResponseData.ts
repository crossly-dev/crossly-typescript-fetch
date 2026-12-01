import { exists, mapValues } from '../../runtime.ts';
import {
  ListOrderCancelRequestsItemRefund,
  ListOrderCancelRequestsItemRefundFromJSON,
  ListOrderCancelRequestsItemRefundFromJSONTyped,
  ListOrderCancelRequestsItemRefundToJSON,
} from './ListOrderCancelRequestsItemRefund.ts';
import {
  ListOrderCancelRequestsItemResponse,
  ListOrderCancelRequestsItemResponseFromJSON,
  ListOrderCancelRequestsItemResponseFromJSONTyped,
  ListOrderCancelRequestsItemResponseToJSON,
} from './ListOrderCancelRequestsItemResponse.ts';

export interface GetOrderCancelRequestResponseData {
  /**
   * The cancel_requested detected event.
   */
  eventId: string;
  orderId: string;
  platform: string;
  state: GetOrderCancelRequestResponseDataStateEnum;
  /**
   * The detected event's own status (asked, acted, …).
   */
  eventStatus: string;
  /**
   * ISO.
   */
  requestedAt: string;
  /**
   * ISO deadline to answer: the marketplace's own when it reports one, else its known window; null when unknown.
   */
  respondBy?: string | null;
  /**
   * The buyer's reason, as the marketplace gave it.
   */
  reason?: string | null;
  title?: string | null;
  buyer?: string | null;
  refund?: ListOrderCancelRequestsItemRefund | null;
  /**
   * Approve is possible: the order has not shipped and is not cancelled.
   */
  canApprove: boolean;
  /**
   * Crossly can cancel it on the marketplace itself (else the seller approves it there and Crossly records it).
   */
  approveOnPlatform: boolean;
  /**
   * Crossly can send a decline to the marketplace (no platform has the verb yet: always false today).
   */
  declineOnPlatform: boolean;
  response?: ListOrderCancelRequestsItemResponse | null;
}

export enum GetOrderCancelRequestResponseDataStateEnum {
  Open = 'open',
  Declined = 'declined',
  Closed = 'closed',
  Approved = 'approved'
}

export function GetOrderCancelRequestResponseDataFromJSON(json: any): GetOrderCancelRequestResponseData {
  return GetOrderCancelRequestResponseDataFromJSONTyped(json, false);
}

export function GetOrderCancelRequestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderCancelRequestResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eventId': json['eventId'],
    'orderId': json['orderId'],
    'platform': json['platform'],
    'state': json['state'],
    'eventStatus': json['eventStatus'],
    'requestedAt': json['requestedAt'],
    'respondBy': !exists(json, 'respondBy') ? undefined : json['respondBy'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'buyer': !exists(json, 'buyer') ? undefined : json['buyer'],
    'refund': !exists(json, 'refund') ? undefined : ListOrderCancelRequestsItemRefundFromJSON(json['refund']),
    'canApprove': json['canApprove'],
    'approveOnPlatform': json['approveOnPlatform'],
    'declineOnPlatform': json['declineOnPlatform'],
    'response': !exists(json, 'response') ? undefined : ListOrderCancelRequestsItemResponseFromJSON(json['response']),
  };
}

export function GetOrderCancelRequestResponseDataToJSON(value?: GetOrderCancelRequestResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eventId': value.eventId,
    'orderId': value.orderId,
    'platform': value.platform,
    'state': value.state,
    'eventStatus': value.eventStatus,
    'requestedAt': value.requestedAt,
    'respondBy': value.respondBy,
    'reason': value.reason,
    'title': value.title,
    'buyer': value.buyer,
    'refund': ListOrderCancelRequestsItemRefundToJSON(value.refund),
    'canApprove': value.canApprove,
    'approveOnPlatform': value.approveOnPlatform,
    'declineOnPlatform': value.declineOnPlatform,
    'response': ListOrderCancelRequestsItemResponseToJSON(value.response),
  };
}

