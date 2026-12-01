export interface CreateVaultMarketIndexBuyResponseResultsOrder {
	id: string;
	status: string;
	filledQuantity: number;
}
export function CreateVaultMarketIndexBuyResponseResultsOrderFromJSON(json: any): CreateVaultMarketIndexBuyResponseResultsOrder {
	return CreateVaultMarketIndexBuyResponseResultsOrderFromJSONTyped(json, false);
}
export function CreateVaultMarketIndexBuyResponseResultsOrderFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketIndexBuyResponseResultsOrder {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'filledQuantity': json['filledQuantity'],
	};
}
export function CreateVaultMarketIndexBuyResponseResultsOrderToJSON(value?: CreateVaultMarketIndexBuyResponseResultsOrder | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'filledQuantity': value.filledQuantity,
	};
}
