export interface ListBuyerProtectionPlansItem {
	id: string;
	purchaseId?: string | null;
	status: string;
	title: string;
	termMonths?: number | null;
	coverage?: string | null;
	termsUrl?: string | null;
	priceCents: number;
	refundCents?: number | null;
	contractId?: string | null;
	itemTitle?: string | null;
	createdAt: string;
}
export function ListBuyerProtectionPlansItemFromJSON(json: any): ListBuyerProtectionPlansItem {
	return ListBuyerProtectionPlansItemFromJSONTyped(json, false);
}
export function ListBuyerProtectionPlansItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerProtectionPlansItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'purchaseId': json['purchaseId'] ?? undefined,
		'status': json['status'],
		'title': json['title'],
		'termMonths': json['termMonths'] ?? undefined,
		'coverage': json['coverage'] ?? undefined,
		'termsUrl': json['termsUrl'] ?? undefined,
		'priceCents': json['priceCents'],
		'refundCents': json['refundCents'] ?? undefined,
		'contractId': json['contractId'] ?? undefined,
		'itemTitle': json['itemTitle'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListBuyerProtectionPlansItemToJSON(value?: ListBuyerProtectionPlansItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'purchaseId': value.purchaseId,
		'status': value.status,
		'title': value.title,
		'termMonths': value.termMonths,
		'coverage': value.coverage,
		'termsUrl': value.termsUrl,
		'priceCents': value.priceCents,
		'refundCents': value.refundCents,
		'contractId': value.contractId,
		'itemTitle': value.itemTitle,
		'createdAt': value.createdAt,
	};
}
