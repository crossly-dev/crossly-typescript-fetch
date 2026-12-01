import { exists, mapValues } from '../../runtime.ts';
export interface GetShopLimitResponseDataPendingRequest {
  id: string;
  status: GetShopLimitResponseDataPendingRequestStatusEnum;
  requestedListings?: number | null;
  requestedValueCents?: number | null;
  reason: string;
  /**
   * The limit granted (approved only).
   */
  grantedListings?: number | null;
  grantedValueCents?: number | null;
  autoApproved: boolean;
  /**
   * Staff's note to the seller (approved or declined).
   */
  decisionNote?: string | null;
  createdAt: string;
  decidedAt?: string | null;
}

export enum GetShopLimitResponseDataPendingRequestStatusEnum {
  Pending = 'pending',
  Cancelled = 'cancelled',
  Declined = 'declined',
  Approved = 'approved'
}

export function GetShopLimitResponseDataPendingRequestFromJSON(json: any): GetShopLimitResponseDataPendingRequest {
  return GetShopLimitResponseDataPendingRequestFromJSONTyped(json, false);
}

export function GetShopLimitResponseDataPendingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponseDataPendingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'requestedListings': !exists(json, 'requestedListings') ? undefined : json['requestedListings'],
    'requestedValueCents': !exists(json, 'requestedValueCents') ? undefined : json['requestedValueCents'],
    'reason': json['reason'],
    'grantedListings': !exists(json, 'grantedListings') ? undefined : json['grantedListings'],
    'grantedValueCents': !exists(json, 'grantedValueCents') ? undefined : json['grantedValueCents'],
    'autoApproved': json['autoApproved'],
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
    'createdAt': json['createdAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function GetShopLimitResponseDataPendingRequestToJSON(value?: GetShopLimitResponseDataPendingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'requestedListings': value.requestedListings,
    'requestedValueCents': value.requestedValueCents,
    'reason': value.reason,
    'grantedListings': value.grantedListings,
    'grantedValueCents': value.grantedValueCents,
    'autoApproved': value.autoApproved,
    'decisionNote': value.decisionNote,
    'createdAt': value.createdAt,
    'decidedAt': value.decidedAt,
  };
}

