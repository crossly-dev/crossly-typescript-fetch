import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTradeBlockEvolutionRecipeResponseRecipe,
  CreateTradeBlockEvolutionRecipeResponseRecipeFromJSON,
  CreateTradeBlockEvolutionRecipeResponseRecipeFromJSONTyped,
  CreateTradeBlockEvolutionRecipeResponseRecipeToJSON,
} from './CreateTradeBlockEvolutionRecipeResponseRecipe.ts';

export interface CreateTradeBlockEvolutionRecipeResponse {
  recipe: CreateTradeBlockEvolutionRecipeResponseRecipe;
}

export function CreateTradeBlockEvolutionRecipeResponseFromJSON(json: any): CreateTradeBlockEvolutionRecipeResponse {
  return CreateTradeBlockEvolutionRecipeResponseFromJSONTyped(json, false);
}

export function CreateTradeBlockEvolutionRecipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipe': CreateTradeBlockEvolutionRecipeResponseRecipeFromJSON(json['recipe']),
  };
}

export function CreateTradeBlockEvolutionRecipeResponseToJSON(value?: CreateTradeBlockEvolutionRecipeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipe': CreateTradeBlockEvolutionRecipeResponseRecipeToJSON(value.recipe),
  };
}

