export interface CreateTradeBlockPostOfferRequestFromItems {
	variantId: string;
	condition?: string;
	gradeKey?: string | null;
	portfolioId?: string | null;
}
export function CreateTradeBlockPostOfferRequestFromItemsFromJSON(json: any): CreateTradeBlockPostOfferRequestFromItems {
	return CreateTradeBlockPostOfferRequestFromItemsFromJSONTyped(json, false);
}
export function CreateTradeBlockPostOfferRequestFromItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockPostOfferRequestFromItems {
	if (json == null) return json;
	return {
		'variantId': json['variantId'],
		'condition': json['condition'] ?? undefined,
		'gradeKey': json['gradeKey'] ?? undefined,
		'portfolioId': json['portfolioId'] ?? undefined,
	};
}
export function CreateTradeBlockPostOfferRequestFromItemsToJSON(value?: CreateTradeBlockPostOfferRequestFromItems | null): any {
	if (value == null) return value;
	return {
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'portfolioId': value.portfolioId,
	};
}
