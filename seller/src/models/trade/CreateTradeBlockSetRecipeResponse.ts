import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTradeBlockSetRecipeResponseRecipe,
  CreateTradeBlockSetRecipeResponseRecipeFromJSON,
  CreateTradeBlockSetRecipeResponseRecipeFromJSONTyped,
  CreateTradeBlockSetRecipeResponseRecipeToJSON,
} from './CreateTradeBlockSetRecipeResponseRecipe.ts';

export interface CreateTradeBlockSetRecipeResponse {
  recipe: CreateTradeBlockSetRecipeResponseRecipe;
}

export function CreateTradeBlockSetRecipeResponseFromJSON(json: any): CreateTradeBlockSetRecipeResponse {
  return CreateTradeBlockSetRecipeResponseFromJSONTyped(json, false);
}

export function CreateTradeBlockSetRecipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockSetRecipeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipe': CreateTradeBlockSetRecipeResponseRecipeFromJSON(json['recipe']),
  };
}

export function CreateTradeBlockSetRecipeResponseToJSON(value?: CreateTradeBlockSetRecipeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipe': CreateTradeBlockSetRecipeResponseRecipeToJSON(value.recipe),
  };
}

