export interface ListBuyerPackOpeningsItemProofTierWeights {
	id: string;
	weight: number;
}
export function ListBuyerPackOpeningsItemProofTierWeightsFromJSON(json: any): ListBuyerPackOpeningsItemProofTierWeights {
	return ListBuyerPackOpeningsItemProofTierWeightsFromJSONTyped(json, false);
}
export function ListBuyerPackOpeningsItemProofTierWeightsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPackOpeningsItemProofTierWeights {
	if (json == null) return json;
	return {
		'id': json['id'],
		'weight': json['weight'],
	};
}
export function ListBuyerPackOpeningsItemProofTierWeightsToJSON(value?: ListBuyerPackOpeningsItemProofTierWeights | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'weight': value.weight,
	};
}
