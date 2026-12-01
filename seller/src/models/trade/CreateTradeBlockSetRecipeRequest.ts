import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTradeBlockEvolutionRecipeRequestInputA,
  CreateTradeBlockEvolutionRecipeRequestInputAFromJSON,
  CreateTradeBlockEvolutionRecipeRequestInputAFromJSONTyped,
  CreateTradeBlockEvolutionRecipeRequestInputAToJSON,
} from './CreateTradeBlockEvolutionRecipeRequestInputA.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'members': ((json['members'] as Array<any>).map(CreateTradeBlockEvolutionRecipeRequestInputAFromJSON)),
    'outputCosmeticId': json['outputCosmeticId'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateTradeBlockSetRecipeRequestToJSON(value?: CreateTradeBlockSetRecipeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'members': ((value.members as Array<any>).map(CreateTradeBlockEvolutionRecipeRequestInputAToJSON)),
    'outputCosmeticId': value.outputCosmeticId,
    'note': value.note,
  };
}

