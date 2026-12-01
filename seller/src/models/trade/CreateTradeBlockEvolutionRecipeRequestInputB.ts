export interface CreateTradeBlockEvolutionRecipeRequestInputB {
	variantId: string;
	condition?: string | null;
	gradeKey?: string | null;
}
export function CreateTradeBlockEvolutionRecipeRequestInputBFromJSON(json: any): CreateTradeBlockEvolutionRecipeRequestInputB {
	return CreateTradeBlockEvolutionRecipeRequestInputBFromJSONTyped(json, false);
}
export function CreateTradeBlockEvolutionRecipeRequestInputBFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeRequestInputB {
	if (json == null) return json;
	return {
		'variantId': json['variantId'],
		'condition': json['condition'] ?? undefined,
		'gradeKey': json['gradeKey'] ?? undefined,
	};
}
export function CreateTradeBlockEvolutionRecipeRequestInputBToJSON(value?: CreateTradeBlockEvolutionRecipeRequestInputB | null): any {
	if (value == null) return value;
	return {
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
	};
}
