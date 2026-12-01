/**
 * The product a pinch would be confirming, when the action is `confirm`.
 * 
 * Carried separately from the action because the client needs the
 * IDENTIFIER to act on it — a confirm re-runs the price comparison against
 * this identifier, and a label would only send it back through text search.
 * Null for every other action, so a client cannot confirm something we never
 * offered.
 */
export interface CreateBuyerLockonConfirmResponseHudConfirm {
	/** Where it came from, so a confirmation can be validated. */
	identifierNs: string;
	identifierValue: string;
	title: string;
	imageUrl?: string | null;
	priceCents?: number | null;
	storeName?: string | null;
}
export function CreateBuyerLockonConfirmResponseHudConfirmFromJSON(json: any): CreateBuyerLockonConfirmResponseHudConfirm {
	return CreateBuyerLockonConfirmResponseHudConfirmFromJSONTyped(json, false);
}
export function CreateBuyerLockonConfirmResponseHudConfirmFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseHudConfirm {
	if (json == null) return json;
	return {
		'identifierNs': json['identifierNs'],
		'identifierValue': json['identifierValue'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'storeName': json['storeName'] ?? undefined,
	};
}
export function CreateBuyerLockonConfirmResponseHudConfirmToJSON(value?: CreateBuyerLockonConfirmResponseHudConfirm | null): any {
	if (value == null) return value;
	return {
		'identifierNs': value.identifierNs,
		'identifierValue': value.identifierValue,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'storeName': value.storeName,
	};
}
