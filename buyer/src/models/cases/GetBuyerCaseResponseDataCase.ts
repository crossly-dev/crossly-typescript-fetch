import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCaseResponseDataCase {
  id: string;
  purchaseId: string;
  sellerUserId: string;
  reason: string;
  state: string;
  createdAt: string;
  updatedAt: string;
  buyerNote?: string | null;
  photoUrls?: Array<string> | null;
  awaitingParty?: string | null;
  escalateAfter?: string | null;
  offeredRefundCents?: number | null;
  resolvedRefundCents?: number | null;
  resolvedDecision?: string | null;
  resolvedAt?: string | null;
}

export function GetBuyerCaseResponseDataCaseFromJSON(json: any): GetBuyerCaseResponseDataCase {
  return GetBuyerCaseResponseDataCaseFromJSONTyped(json, false);
}

export function GetBuyerCaseResponseDataCaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseDataCase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'purchaseId': json['purchaseId'],
    'sellerUserId': json['sellerUserId'],
    'reason': json['reason'],
    'state': json['state'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'buyerNote': !exists(json, 'buyerNote') ? undefined : json['buyerNote'],
    'photoUrls': !exists(json, 'photoUrls') ? undefined : json['photoUrls'],
    'awaitingParty': !exists(json, 'awaitingParty') ? undefined : json['awaitingParty'],
    'escalateAfter': !exists(json, 'escalateAfter') ? undefined : json['escalateAfter'],
    'offeredRefundCents': !exists(json, 'offeredRefundCents') ? undefined : json['offeredRefundCents'],
    'resolvedRefundCents': !exists(json, 'resolvedRefundCents') ? undefined : json['resolvedRefundCents'],
    'resolvedDecision': !exists(json, 'resolvedDecision') ? undefined : json['resolvedDecision'],
    'resolvedAt': !exists(json, 'resolvedAt') ? undefined : json['resolvedAt'],
  };
}

export function GetBuyerCaseResponseDataCaseToJSON(value?: GetBuyerCaseResponseDataCase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'purchaseId': value.purchaseId,
    'sellerUserId': value.sellerUserId,
    'reason': value.reason,
    'state': value.state,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'buyerNote': value.buyerNote,
    'photoUrls': value.photoUrls,
    'awaitingParty': value.awaitingParty,
    'escalateAfter': value.escalateAfter,
    'offeredRefundCents': value.offeredRefundCents,
    'resolvedRefundCents': value.resolvedRefundCents,
    'resolvedDecision': value.resolvedDecision,
    'resolvedAt': value.resolvedAt,
  };
}

