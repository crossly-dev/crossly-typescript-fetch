import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockEvolutionRecipeRequestInputA {
  variantId: string;
  condition?: string | null;
  gradeKey?: string | null;
}

export function CreateTradeBlockEvolutionRecipeRequestInputAFromJSON(json: any): CreateTradeBlockEvolutionRecipeRequestInputA {
  return CreateTradeBlockEvolutionRecipeRequestInputAFromJSONTyped(json, false);
}

export function CreateTradeBlockEvolutionRecipeRequestInputAFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeRequestInputA {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'variantId': json['variantId'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
  };
}

export function CreateTradeBlockEvolutionRecipeRequestInputAToJSON(value?: CreateTradeBlockEvolutionRecipeRequestInputA | null): any {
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

