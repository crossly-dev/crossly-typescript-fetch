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
	if (json == null) return json;
	return {
		'id': json['id'],
		'purchaseId': json['purchaseId'],
		'sellerUserId': json['sellerUserId'],
		'reason': json['reason'],
		'state': json['state'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'buyerNote': json['buyerNote'] ?? undefined,
		'photoUrls': json['photoUrls'] ?? undefined,
		'awaitingParty': json['awaitingParty'] ?? undefined,
		'escalateAfter': json['escalateAfter'] ?? undefined,
		'offeredRefundCents': json['offeredRefundCents'] ?? undefined,
		'resolvedRefundCents': json['resolvedRefundCents'] ?? undefined,
		'resolvedDecision': json['resolvedDecision'] ?? undefined,
		'resolvedAt': json['resolvedAt'] ?? undefined,
	};
}
export function GetBuyerCaseResponseDataCaseToJSON(value?: GetBuyerCaseResponseDataCase | null): any {
	if (value == null) return value;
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
