import { exists, mapValues } from '../../runtime.ts';
import {
  GetPayoutIdentityResponseDataDueNow,
  GetPayoutIdentityResponseDataDueNowFromJSON,
  GetPayoutIdentityResponseDataDueNowFromJSONTyped,
  GetPayoutIdentityResponseDataDueNowToJSON,
} from './GetPayoutIdentityResponseDataDueNow.ts';
import {
  GetPayoutIdentityResponseDataErrors,
  GetPayoutIdentityResponseDataErrorsFromJSON,
  GetPayoutIdentityResponseDataErrorsFromJSONTyped,
  GetPayoutIdentityResponseDataErrorsToJSON,
} from './GetPayoutIdentityResponseDataErrors.ts';

export interface GetPayoutIdentityResponseData {
  status: GetPayoutIdentityResponseDataStatusEnum;
  hasAccount: boolean;
  /**
   * Whose Connect account this is: the store's own, or the owner's (the default store, or a store not set up).
   */
  accountSource?: GetPayoutIdentityResponseDataAccountSourceEnum;
  detailsSubmitted: boolean;
  payoutsEnabled: boolean;
  chargesEnabled: boolean;
  /**
   * Due now (past due first): payouts stop or stay off until Stripe has them.
   */
  dueNow: Array<GetPayoutIdentityResponseDataDueNow>;
  /**
   * Stripe will ask later (at a volume threshold); the link collects them up front.
   */
  dueLater: Array<GetPayoutIdentityResponseDataDueNow>;
  /**
   * Sent, and Stripe is checking them.
   */
  inReview: Array<GetPayoutIdentityResponseDataDueNow>;
  pastDue: Array<string>;
  currentlyDue: Array<string>;
  eventuallyDue: Array<string>;
  pendingVerification: Array<string>;
  errors: Array<GetPayoutIdentityResponseDataErrors>;
  disabledReason?: string | null;
  disabledReasonText?: string | null;
  currentDeadline?: string | null;
  syncedAt?: string | null;
}

export enum GetPayoutIdentityResponseDataStatusEnum {
  Pending = 'pending',
  Verified = 'verified',
  NotStarted = 'not_started',
  Restricted = 'restricted',
  ActionRequired = 'action_required'
}/**
*/
export enum GetPayoutIdentityResponseDataAccountSourceEnum {
  Store = 'store',
  Owner = 'owner'
}

export function GetPayoutIdentityResponseDataFromJSON(json: any): GetPayoutIdentityResponseData {
  return GetPayoutIdentityResponseDataFromJSONTyped(json, false);
}

export function GetPayoutIdentityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutIdentityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'hasAccount': json['hasAccount'],
    'accountSource': !exists(json, 'accountSource') ? undefined : json['accountSource'],
    'detailsSubmitted': json['detailsSubmitted'],
    'payoutsEnabled': json['payoutsEnabled'],
    'chargesEnabled': json['chargesEnabled'],
    'dueNow': ((json['dueNow'] as Array<any>).map(GetPayoutIdentityResponseDataDueNowFromJSON)),
    'dueLater': ((json['dueLater'] as Array<any>).map(GetPayoutIdentityResponseDataDueNowFromJSON)),
    'inReview': ((json['inReview'] as Array<any>).map(GetPayoutIdentityResponseDataDueNowFromJSON)),
    'pastDue': json['pastDue'],
    'currentlyDue': json['currentlyDue'],
    'eventuallyDue': json['eventuallyDue'],
    'pendingVerification': json['pendingVerification'],
    'errors': ((json['errors'] as Array<any>).map(GetPayoutIdentityResponseDataErrorsFromJSON)),
    'disabledReason': !exists(json, 'disabledReason') ? undefined : json['disabledReason'],
    'disabledReasonText': !exists(json, 'disabledReasonText') ? undefined : json['disabledReasonText'],
    'currentDeadline': !exists(json, 'currentDeadline') ? undefined : json['currentDeadline'],
    'syncedAt': !exists(json, 'syncedAt') ? undefined : json['syncedAt'],
  };
}

export function GetPayoutIdentityResponseDataToJSON(value?: GetPayoutIdentityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'hasAccount': value.hasAccount,
    'accountSource': value.accountSource,
    'detailsSubmitted': value.detailsSubmitted,
    'payoutsEnabled': value.payoutsEnabled,
    'chargesEnabled': value.chargesEnabled,
    'dueNow': ((value.dueNow as Array<any>).map(GetPayoutIdentityResponseDataDueNowToJSON)),
    'dueLater': ((value.dueLater as Array<any>).map(GetPayoutIdentityResponseDataDueNowToJSON)),
    'inReview': ((value.inReview as Array<any>).map(GetPayoutIdentityResponseDataDueNowToJSON)),
    'pastDue': value.pastDue,
    'currentlyDue': value.currentlyDue,
    'eventuallyDue': value.eventuallyDue,
    'pendingVerification': value.pendingVerification,
    'errors': ((value.errors as Array<any>).map(GetPayoutIdentityResponseDataErrorsToJSON)),
    'disabledReason': value.disabledReason,
    'disabledReasonText': value.disabledReasonText,
    'currentDeadline': value.currentDeadline,
    'syncedAt': value.syncedAt,
  };
}

