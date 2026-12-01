export interface ListBuyerVaultItem {
	id: string;
	status: string;
	skuId: string;
	skuName?: string | null;
	imageUrl?: string | null;
	variantId?: string | null;
	variantLabel?: string | null;
	condition: string;
	gradeKey?: string | null;
	location?: string | null;
	lastSaleCents?: number | null;
	askPriceCents?: number | null;
	withdrawSpeed?: string | null;
	withdrawTracking?: string | null;
	receivedAt?: string | null;
	/** What is really going on with it: in_auction, pledged, collateral, lent, in_grading, gift_pending, else the status. */
	situation?: string | null;
	earlyWithdrawFeeCents?: number | null;
}
export function ListBuyerVaultItemFromJSON(json: any): ListBuyerVaultItem {
	return ListBuyerVaultItemFromJSONTyped(json, false);
}
export function ListBuyerVaultItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'skuId': json['skuId'],
		'skuName': json['skuName'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'variantId': json['variantId'] ?? undefined,
		'variantLabel': json['variantLabel'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'location': json['location'] ?? undefined,
		'lastSaleCents': json['lastSaleCents'] ?? undefined,
		'askPriceCents': json['askPriceCents'] ?? undefined,
		'withdrawSpeed': json['withdrawSpeed'] ?? undefined,
		'withdrawTracking': json['withdrawTracking'] ?? undefined,
		'receivedAt': json['receivedAt'] ?? undefined,
		'situation': json['situation'] ?? undefined,
		'earlyWithdrawFeeCents': json['earlyWithdrawFeeCents'] ?? undefined,
	};
}
export function ListBuyerVaultItemToJSON(value?: ListBuyerVaultItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'skuId': value.skuId,
		'skuName': value.skuName,
		'imageUrl': value.imageUrl,
		'variantId': value.variantId,
		'variantLabel': value.variantLabel,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'location': value.location,
		'lastSaleCents': value.lastSaleCents,
		'askPriceCents': value.askPriceCents,
		'withdrawSpeed': value.withdrawSpeed,
		'withdrawTracking': value.withdrawTracking,
		'receivedAt': value.receivedAt,
		'situation': value.situation,
		'earlyWithdrawFeeCents': value.earlyWithdrawFeeCents,
	};
}
