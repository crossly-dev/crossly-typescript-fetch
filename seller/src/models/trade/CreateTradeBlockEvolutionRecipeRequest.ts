import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTradeBlockEvolutionRecipeRequestInputA,
  CreateTradeBlockEvolutionRecipeRequestInputAFromJSON,
  CreateTradeBlockEvolutionRecipeRequestInputAFromJSONTyped,
  CreateTradeBlockEvolutionRecipeRequestInputAToJSON,
} from './CreateTradeBlockEvolutionRecipeRequestInputA.ts';
import {
  CreateTradeBlockEvolutionRecipeRequestInputB,
  CreateTradeBlockEvolutionRecipeRequestInputBFromJSON,
  CreateTradeBlockEvolutionRecipeRequestInputBFromJSONTyped,
  CreateTradeBlockEvolutionRecipeRequestInputBToJSON,
} from './CreateTradeBlockEvolutionRecipeRequestInputB.ts';

export interface CreateTradeBlockEvolutionRecipeRequest {
  name: string;
  inputA: CreateTradeBlockEvolutionRecipeRequestInputA;
  outputCosmeticId: string;
  note?: string | null;
  inputB?: CreateTradeBlockEvolutionRecipeRequestInputB | null;
}

export function CreateTradeBlockEvolutionRecipeRequestFromJSON(json: any): CreateTradeBlockEvolutionRecipeRequest {
  return CreateTradeBlockEvolutionRecipeRequestFromJSONTyped(json, false);
}

export function CreateTradeBlockEvolutionRecipeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'inputA': CreateTradeBlockEvolutionRecipeRequestInputAFromJSON(json['inputA']),
    'outputCosmeticId': json['outputCosmeticId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'inputB': !exists(json, 'inputB') ? undefined : CreateTradeBlockEvolutionRecipeRequestInputBFromJSON(json['inputB']),
  };
}

export function CreateTradeBlockEvolutionRecipeRequestToJSON(value?: CreateTradeBlockEvolutionRecipeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'inputA': CreateTradeBlockEvolutionRecipeRequestInputAToJSON(value.inputA),
    'outputCosmeticId': value.outputCosmeticId,
    'note': value.note,
    'inputB': CreateTradeBlockEvolutionRecipeRequestInputBToJSON(value.inputB),
  };
}

