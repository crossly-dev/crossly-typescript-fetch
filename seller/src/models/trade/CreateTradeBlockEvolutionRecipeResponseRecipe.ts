import { exists, mapValues } from '../../runtime.ts';
export interface CreateTradeBlockEvolutionRecipeResponseRecipe {
  id: string;
  name: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  note?: string | null;
  merchantId: string;
  version: number;
  reviewedAt?: Date | null;
  creatorSubjectId: string;
  outputCosmeticId: string;
  inputAVariantId: string;
  inputACondition?: string | null;
  inputAGradeKey?: string | null;
  inputBVariantId?: string | null;
  inputBCondition?: string | null;
  inputBGradeKey?: string | null;
  frozenAt?: Date | null;
}

export function CreateTradeBlockEvolutionRecipeResponseRecipeFromJSON(json: any): CreateTradeBlockEvolutionRecipeResponseRecipe {
  return CreateTradeBlockEvolutionRecipeResponseRecipeFromJSONTyped(json, false);
}

export function CreateTradeBlockEvolutionRecipeResponseRecipeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockEvolutionRecipeResponseRecipe {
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
    'creatorSubjectId': json['creatorSubjectId'],
    'outputCosmeticId': json['outputCosmeticId'],
    'inputAVariantId': json['inputAVariantId'],
    'inputACondition': !exists(json, 'inputACondition') ? undefined : json['inputACondition'],
    'inputAGradeKey': !exists(json, 'inputAGradeKey') ? undefined : json['inputAGradeKey'],
    'inputBVariantId': !exists(json, 'inputBVariantId') ? undefined : json['inputBVariantId'],
    'inputBCondition': !exists(json, 'inputBCondition') ? undefined : json['inputBCondition'],
    'inputBGradeKey': !exists(json, 'inputBGradeKey') ? undefined : json['inputBGradeKey'],
    'frozenAt': !exists(json, 'frozenAt') ? undefined : (json['frozenAt'] === null ? null : new Date(json['frozenAt'])),
  };
}

export function CreateTradeBlockEvolutionRecipeResponseRecipeToJSON(value?: CreateTradeBlockEvolutionRecipeResponseRecipe | null): any {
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
    'creatorSubjectId': value.creatorSubjectId,
    'outputCosmeticId': value.outputCosmeticId,
    'inputAVariantId': value.inputAVariantId,
    'inputACondition': value.inputACondition,
    'inputAGradeKey': value.inputAGradeKey,
    'inputBVariantId': value.inputBVariantId,
    'inputBCondition': value.inputBCondition,
    'inputBGradeKey': value.inputBGradeKey,
    'frozenAt': value.frozenAt === undefined ? undefined : (value.frozenAt === null ? null : value.frozenAt.toISOString()),
  };
}

