export interface GetMarketProductResponseDataProductProposedVariants {
	label: string;
	sortKey?: number | null;
}
export function GetMarketProductResponseDataProductProposedVariantsFromJSON(json: any): GetMarketProductResponseDataProductProposedVariants {
	return GetMarketProductResponseDataProductProposedVariantsFromJSONTyped(json, false);
}
export function GetMarketProductResponseDataProductProposedVariantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseDataProductProposedVariants {
	if (json == null) return json;
	return {
		'label': json['label'],
		'sortKey': json['sortKey'] ?? undefined,
	};
}
export function GetMarketProductResponseDataProductProposedVariantsToJSON(value?: GetMarketProductResponseDataProductProposedVariants | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'sortKey': value.sortKey,
	};
}
