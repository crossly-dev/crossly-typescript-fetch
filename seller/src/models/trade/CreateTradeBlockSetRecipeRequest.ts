import { CreateTradeBlockEvolutionRecipeRequestInputA, CreateTradeBlockEvolutionRecipeRequestInputAFromJSON, CreateTradeBlockEvolutionRecipeRequestInputAToJSON } from './CreateTradeBlockEvolutionRecipeRequestInputA.ts';
export interface CreateTradeBlockSetRecipeRequest {
	name: string;
	members: Array<CreateTradeBlockEvolutionRecipeRequestInputA>;
	outputCosmeticId: string;
	note?: string | null;
}
export function CreateTradeBlockSetRecipeRequestFromJSON(json: any): CreateTradeBlockSetRecipeRequest {
	return CreateTradeBlockSetRecipeRequestFromJSONTyped(json, false);
}
export function CreateTradeBlockSetRecipeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockSetRecipeRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'members': ((json['members'] as Array<any>).map(CreateTradeBlockEvolutionRecipeRequestInputAFromJSON)),
		'outputCosmeticId': json['outputCosmeticId'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateTradeBlockSetRecipeRequestToJSON(value?: CreateTradeBlockSetRecipeRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'members': ((value.members as Array<any>).map(CreateTradeBlockEvolutionRecipeRequestInputAToJSON)),
		'outputCosmeticId': value.outputCosmeticId,
		'note': value.note,
	};
}
