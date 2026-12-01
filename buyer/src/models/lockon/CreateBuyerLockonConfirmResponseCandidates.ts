export interface CreateBuyerLockonConfirmResponseCandidates {
	/** Where it came from, so a confirmation can be validated. */
	identifierNs: string;
	identifierValue: string;
	title: string;
	imageUrl?: string | null;
	priceCents?: number | null;
	storeName?: string | null;
}
export function CreateBuyerLockonConfirmResponseCandidatesFromJSON(json: any): CreateBuyerLockonConfirmResponseCandidates {
	return CreateBuyerLockonConfirmResponseCandidatesFromJSONTyped(json, false);
}
export function CreateBuyerLockonConfirmResponseCandidatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseCandidates {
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
export function CreateBuyerLockonConfirmResponseCandidatesToJSON(value?: CreateBuyerLockonConfirmResponseCandidates | null): any {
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
