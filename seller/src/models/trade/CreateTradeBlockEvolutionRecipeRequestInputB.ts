import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockEvolutionRecipeRequestInputB {
  variantId: string;
  condition?: string | null;
  gradeKey?: string | null;
}

export function CreateTradeBlockEvolutionRecipeRequestInputBFromJSON(json: any): CreateTradeBlockEvolutionRecipeRequestInputB {
  return CreateTradeBlockEvolutionRecipeRequestInputBFromJSONTyped(json, false);
}

export function CreateTradeBlockEvolutionRecipeRequestInputBFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeRequestInputB {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function CreateTradeBlockEvolutionRecipeRequestInputBToJSON(value?: CreateTradeBlockEvolutionRecipeRequestInputB | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'variantId': value.variantId,
    'condition': value.condition,
    'gradeKey': value.gradeKey,
  };
}

