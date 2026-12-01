import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderCancelResponseRefund,
  CreateOrderCancelResponseRefundFromJSON,
  CreateOrderCancelResponseRefundFromJSONTyped,
  CreateOrderCancelResponseRefundToJSON,
} from './CreateOrderCancelResponseRefund.ts';

export interface CreateOrderCancelResponse {
  /**
   * The marketplace outcome, or already_cancelled when the order was cancelled before this call.
   */
  platformCancel: CreateOrderCancelResponsePlatformCancelEnum;
  refund?: CreateOrderCancelResponseRefund | null;
  platform: string;
  orderId: string;
  /**
   * The platform's error, VERBATIM. Deliberately not summarised — the
   * marketplace names what it objected to, and summarising throws that away.
   * eBay reason codes are now fetched per order via checkCancelEligibility
   * rather than guessed, but a rejection can still happen (order state changed
   * between the probe and the cancel), and this is how it gets diagnosed.
   */
  error?: string | null;
  /**
   * Cookie track only.
   */
  jobId?: string | null;
  /**
   * True unless the cancel was relayed to the managing app (then false until it completes).
   */
  cancelledInCrossly: boolean;
  /**
   * platformCancel 'relayed': the app command tracking it.
   */
  commandId?: string | null;
  /**
   * Platform payload (e.g. eBay's cancellationId) when it answered.
   */
  platformResult?: { [key: string]: any; } | null;
}

export enum CreateOrderCancelResponsePlatformCancelEnum {
  Sent = 'sent',
  Failed = 'failed',
  Queued = 'queued',
  Relayed = 'relayed',
  Unsupported = 'unsupported',
  NoPlatformOrderId = 'no_platform_order_id',
  RecordedOnly = 'recorded_only',
  AlreadyCancelled = 'already_cancelled'
}

export function CreateOrderCancelResponseFromJSON(json: any): CreateOrderCancelResponse {
  return CreateOrderCancelResponseFromJSONTyped(json, false);
}

export function CreateOrderCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformCancel': json['platformCancel'],
    'refund': !exists(json, 'refund') ? undefined : CreateOrderCancelResponseRefundFromJSON(json['refund']),
    'platform': json['platform'],
    'orderId': json['orderId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'cancelledInCrossly': json['cancelledInCrossly'],
    'commandId': !exists(json, 'commandId') ? undefined : json['commandId'],
    'platformResult': !exists(json, 'platformResult') ? undefined : json['platformResult'],
  };
}

export function CreateOrderCancelResponseToJSON(value?: CreateOrderCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformCancel': value.platformCancel,
    'refund': CreateOrderCancelResponseRefundToJSON(value.refund),
    'platform': value.platform,
    'orderId': value.orderId,
    'error': value.error,
    'jobId': value.jobId,
    'cancelledInCrossly': value.cancelledInCrossly,
    'commandId': value.commandId,
    'platformResult': value.platformResult,
  };
}

