import { exists, mapValues } from '../../runtime.ts';
import {
  CreateTradeBlockEvolutionRecipeRequestInputA,
  CreateTradeBlockEvolutionRecipeRequestInputAFromJSON,
  CreateTradeBlockEvolutionRecipeRequestInputAFromJSONTyped,
  CreateTradeBlockEvolutionRecipeRequestInputAToJSON,
} from './CreateTradeBlockEvolutionRecipeRequestInputA.ts';

export interface CreateTradeBlockSetRecipeResponseRecipe {
  id: string;
  name: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  note?: string | null;
  merchantId: string;
  version: number;
  reviewedAt?: Date | null;
  members: Array<CreateTradeBlockEvolutionRecipeRequestInputA>;
  creatorSubjectId: string;
  outputCosmeticId: string;
  frozenAt?: Date | null;
}

export function CreateTradeBlockSetRecipeResponseRecipeFromJSON(json: any): CreateTradeBlockSetRecipeResponseRecipe {
  return CreateTradeBlockSetRecipeResponseRecipeFromJSONTyped(json, false);
}

export function CreateTradeBlockSetRecipeResponseRecipeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockSetRecipeResponseRecipe {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'active': json['active'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'note': !exists(json, 'note') ? undefined : json['note'],
    'merchantId': json['merchantId'],
    'version': json['version'],
    'reviewedAt': !exists(json, 'reviewedAt') ? undefined : (json['reviewedAt'] === null ? null : new Date(json['reviewedAt'])),
    'members': ((json['members'] as Array<any>).map(CreateTradeBlockEvolutionRecipeRequestInputAFromJSON)),
    'creatorSubjectId': json['creatorSubjectId'],
    'outputCosmeticId': json['outputCosmeticId'],
    'frozenAt': !exists(json, 'frozenAt') ? undefined : (json['frozenAt'] === null ? null : new Date(json['frozenAt'])),
  };
}

export function CreateTradeBlockSetRecipeResponseRecipeToJSON(value?: CreateTradeBlockSetRecipeResponseRecipe | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'active': value.active,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'note': value.note,
    'merchantId': value.merchantId,
    'version': value.version,
    'reviewedAt': value.reviewedAt === undefined ? undefined : (value.reviewedAt === null ? null : value.reviewedAt.toISOString()),
    'members': ((value.members as Array<any>).map(CreateTradeBlockEvolutionRecipeRequestInputAToJSON)),
    'creatorSubjectId': value.creatorSubjectId,
    'outputCosmeticId': value.outputCosmeticId,
    'frozenAt': value.frozenAt === undefined ? undefined : (value.frozenAt === null ? null : value.frozenAt.toISOString()),
  };
}

