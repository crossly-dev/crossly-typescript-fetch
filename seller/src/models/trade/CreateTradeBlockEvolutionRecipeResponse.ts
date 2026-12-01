import { CreateTradeBlockEvolutionRecipeResponseRecipe, CreateTradeBlockEvolutionRecipeResponseRecipeFromJSON, CreateTradeBlockEvolutionRecipeResponseRecipeToJSON } from './CreateTradeBlockEvolutionRecipeResponseRecipe.ts';
export interface CreateTradeBlockEvolutionRecipeResponse {
	recipe: CreateTradeBlockEvolutionRecipeResponseRecipe;
}
export function CreateTradeBlockEvolutionRecipeResponseFromJSON(json: any): CreateTradeBlockEvolutionRecipeResponse {
	return CreateTradeBlockEvolutionRecipeResponseFromJSONTyped(json, false);
}
export function CreateTradeBlockEvolutionRecipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeResponse {
	if (json == null) return json;
	return {
		'recipe': CreateTradeBlockEvolutionRecipeResponseRecipeFromJSON(json['recipe']),
	};
}
export function CreateTradeBlockEvolutionRecipeResponseToJSON(value?: CreateTradeBlockEvolutionRecipeResponse | null): any {
	if (value == null) return value;
	return {
		'recipe': CreateTradeBlockEvolutionRecipeResponseRecipeToJSON(value.recipe),
	};
}
