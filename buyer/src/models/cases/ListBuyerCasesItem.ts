export interface ListBuyerCasesItem {
	id: string;
	purchaseId: string;
	/** inr, snad, counterfeit, damaged, wrong_item, other. */
	reason: string;
	state: string;
	createdAt: string;
	updatedAt: string;
	/** not_received | return | problem. */
	kind: string;
	closed: boolean;
	/** The case is waiting on you. */
	yourTurn: boolean;
	awaitingParty?: string | null;
	escalateAfter?: string | null;
	/** A refund on the table, in cents. */
	offeredRefundCents?: number | null;
	resolvedRefundCents?: number | null;
	resolvedAt?: string | null;
	returnLabelUrl?: string | null;
	returnTrackingCode?: string | null;
	returnTrackingCarrier?: string | null;
	returnTrackingStatus?: string | null;
	returnDeliveredAt?: string | null;
	/** What you paid for the order, in cents. */
	buyerPaidCents?: number | null;
	itemTitle?: string | null;
	itemThumbnail?: string | null;
	sellerName?: string | null;
}
export function ListBuyerCasesItemFromJSON(json: any): ListBuyerCasesItem {
	return ListBuyerCasesItemFromJSONTyped(json, false);
}
export function ListBuyerCasesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCasesItem {
	if (json == null) return json;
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
		'awaitingParty': json['awaitingParty'] ?? undefined,
		'escalateAfter': json['escalateAfter'] ?? undefined,
		'offeredRefundCents': json['offeredRefundCents'] ?? undefined,
		'resolvedRefundCents': json['resolvedRefundCents'] ?? undefined,
		'resolvedAt': json['resolvedAt'] ?? undefined,
		'returnLabelUrl': json['returnLabelUrl'] ?? undefined,
		'returnTrackingCode': json['returnTrackingCode'] ?? undefined,
		'returnTrackingCarrier': json['returnTrackingCarrier'] ?? undefined,
		'returnTrackingStatus': json['returnTrackingStatus'] ?? undefined,
		'returnDeliveredAt': json['returnDeliveredAt'] ?? undefined,
		'buyerPaidCents': json['buyerPaidCents'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'itemThumbnail': json['itemThumbnail'] ?? undefined,
		'sellerName': json['sellerName'] ?? undefined,
	};
}
export function ListBuyerCasesItemToJSON(value?: ListBuyerCasesItem | null): any {
	if (value == null) return value;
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
