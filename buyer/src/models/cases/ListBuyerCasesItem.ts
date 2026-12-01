import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCasesItem {
  id: string;
  purchaseId: string;
  /**
   * inr, snad, counterfeit, damaged, wrong_item, other.
   */
  reason: string;
  state: string;
  createdAt: string;
  updatedAt: string;
  /**
   * not_received | return | problem.
   */
  kind: string;
  closed: boolean;
  /**
   * The case is waiting on you.
   */
  yourTurn: boolean;
  awaitingParty?: string | null;
  escalateAfter?: string | null;
  /**
   * A refund on the table, in cents.
   */
  offeredRefundCents?: number | null;
  resolvedRefundCents?: number | null;
  resolvedAt?: string | null;
  returnLabelUrl?: string | null;
  returnTrackingCode?: string | null;
  returnTrackingCarrier?: string | null;
  returnTrackingStatus?: string | null;
  returnDeliveredAt?: string | null;
  /**
   * What you paid for the order, in cents.
   */
  buyerPaidCents?: number | null;
  itemTitle?: string | null;
  itemThumbnail?: string | null;
  sellerName?: string | null;
}

export function ListBuyerCasesItemFromJSON(json: any): ListBuyerCasesItem {
  return ListBuyerCasesItemFromJSONTyped(json, false);
}

export function ListBuyerCasesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCasesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'purchaseId': json['purchaseId'],
    'reason': json['reason'],
    'state': json['state'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'kind': json['kind'],
    'closed': json['closed'],
    'yourTurn': json['yourTurn'],
    'awaitingParty': !exists(json, 'awaitingParty') ? undefined : json['awaitingParty'],
    'escalateAfter': !exists(json, 'escalateAfter') ? undefined : json['escalateAfter'],
    'offeredRefundCents': !exists(json, 'offeredRefundCents') ? undefined : json['offeredRefundCents'],
    'resolvedRefundCents': !exists(json, 'resolvedRefundCents') ? undefined : json['resolvedRefundCents'],
    'resolvedAt': !exists(json, 'resolvedAt') ? undefined : json['resolvedAt'],
    'returnLabelUrl': !exists(json, 'returnLabelUrl') ? undefined : json['returnLabelUrl'],
    'returnTrackingCode': !exists(json, 'returnTrackingCode') ? undefined : json['returnTrackingCode'],
    'returnTrackingCarrier': !exists(json, 'returnTrackingCarrier') ? undefined : json['returnTrackingCarrier'],
    'returnTrackingStatus': !exists(json, 'returnTrackingStatus') ? undefined : json['returnTrackingStatus'],
    'returnDeliveredAt': !exists(json, 'returnDeliveredAt') ? undefined : json['returnDeliveredAt'],
    'buyerPaidCents': !exists(json, 'buyerPaidCents') ? undefined : json['buyerPaidCents'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'itemThumbnail': !exists(json, 'itemThumbnail') ? undefined : json['itemThumbnail'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
  };
}

export function ListBuyerCasesItemToJSON(value?: ListBuyerCasesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'purchaseId': value.purchaseId,
    'reason': value.reason,
    'state': value.state,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'kind': value.kind,
    'closed': value.closed,
    'yourTurn': value.yourTurn,
    'awaitingParty': value.awaitingParty,
    'escalateAfter': value.escalateAfter,
    'offeredRefundCents': value.offeredRefundCents,
    'resolvedRefundCents': value.resolvedRefundCents,
    'resolvedAt': value.resolvedAt,
    'returnLabelUrl': value.returnLabelUrl,
    'returnTrackingCode': value.returnTrackingCode,
    'returnTrackingCarrier': value.returnTrackingCarrier,
    'returnTrackingStatus': value.returnTrackingStatus,
    'returnDeliveredAt': value.returnDeliveredAt,
    'buyerPaidCents': value.buyerPaidCents,
    'itemTitle': value.itemTitle,
    'itemThumbnail': value.itemThumbnail,
    'sellerName': value.sellerName,
  };
}

