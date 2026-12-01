import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiCategorizeResponseColors,
  CreateAiCategorizeResponseColorsFromJSON,
  CreateAiCategorizeResponseColorsFromJSONTyped,
  CreateAiCategorizeResponseColorsToJSON,
} from './CreateAiCategorizeResponseColors.ts';
import {
  CreateAiMagicListingResponsePriceRange,
  CreateAiMagicListingResponsePriceRangeFromJSON,
  CreateAiMagicListingResponsePriceRangeFromJSONTyped,
  CreateAiMagicListingResponsePriceRangeToJSON,
} from './CreateAiMagicListingResponsePriceRange.ts';
import {
  CreateAiMagicListingResponseSuggestedPrice,
  CreateAiMagicListingResponseSuggestedPriceFromJSON,
  CreateAiMagicListingResponseSuggestedPriceFromJSONTyped,
  CreateAiMagicListingResponseSuggestedPriceToJSON,
} from './CreateAiMagicListingResponseSuggestedPrice.ts';
import {
  ValueConfidence,
  ValueConfidenceFromJSON,
  ValueConfidenceFromJSONTyped,
  ValueConfidenceToJSON,
} from '../common/ValueConfidence.ts';

export interface CreateAiMagicListingResponse {
  description?: ValueConfidence | null;
  suggestedPrice?: CreateAiMagicListingResponseSuggestedPrice | null;
  priceRange?: CreateAiMagicListingResponsePriceRange | null;
  category?: ValueConfidence | null;
  subCategory?: ValueConfidence | null;
  brand?: ValueConfidence | null;
  condition?: ValueConfidence | null;
  colors?: CreateAiCategorizeResponseColors | null;
  size?: ValueConfidence | null;
  tags?: CreateAiCategorizeResponseColors | null;
  suggestedTitle?: ValueConfidence | null;
  material?: ValueConfidence | null;
  style?: ValueConfidence | null;
  pattern?: ValueConfidence | null;
  department?: ValueConfidence | null;
  gender?: ValueConfidence | null;
  itemType?: ValueConfidence | null;
  sizeSystem?: ValueConfidence | null;
}

export function CreateAiMagicListingResponseFromJSON(json: any): CreateAiMagicListingResponse {
  return CreateAiMagicListingResponseFromJSONTyped(json, false);
}

export function CreateAiMagicListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'description': !exists(json, 'description') ? undefined : ValueConfidenceFromJSON(json['description']),
    'suggestedPrice': !exists(json, 'suggestedPrice') ? undefined : CreateAiMagicListingResponseSuggestedPriceFromJSON(json['suggestedPrice']),
    'priceRange': !exists(json, 'priceRange') ? undefined : CreateAiMagicListingResponsePriceRangeFromJSON(json['priceRange']),
    'category': !exists(json, 'category') ? undefined : ValueConfidenceFromJSON(json['category']),
    'subCategory': !exists(json, 'subCategory') ? undefined : ValueConfidenceFromJSON(json['subCategory']),
    'brand': !exists(json, 'brand') ? undefined : ValueConfidenceFromJSON(json['brand']),
    'condition': !exists(json, 'condition') ? undefined : ValueConfidenceFromJSON(json['condition']),
    'colors': !exists(json, 'colors') ? undefined : CreateAiCategorizeResponseColorsFromJSON(json['colors']),
    'size': !exists(json, 'size') ? undefined : ValueConfidenceFromJSON(json['size']),
    'tags': !exists(json, 'tags') ? undefined : CreateAiCategorizeResponseColorsFromJSON(json['tags']),
    'suggestedTitle': !exists(json, 'suggestedTitle') ? undefined : ValueConfidenceFromJSON(json['suggestedTitle']),
    'material': !exists(json, 'material') ? undefined : ValueConfidenceFromJSON(json['material']),
    'style': !exists(json, 'style') ? undefined : ValueConfidenceFromJSON(json['style']),
    'pattern': !exists(json, 'pattern') ? undefined : ValueConfidenceFromJSON(json['pattern']),
    'department': !exists(json, 'department') ? undefined : ValueConfidenceFromJSON(json['department']),
    'gender': !exists(json, 'gender') ? undefined : ValueConfidenceFromJSON(json['gender']),
    'itemType': !exists(json, 'itemType') ? undefined : ValueConfidenceFromJSON(json['itemType']),
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : ValueConfidenceFromJSON(json['sizeSystem']),
  };
}

export function CreateAiMagicListingResponseToJSON(value?: CreateAiMagicListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'description': ValueConfidenceToJSON(value.description),
    'suggestedPrice': CreateAiMagicListingResponseSuggestedPriceToJSON(value.suggestedPrice),
    'priceRange': CreateAiMagicListingResponsePriceRangeToJSON(value.priceRange),
    'category': ValueConfidenceToJSON(value.category),
    'subCategory': ValueConfidenceToJSON(value.subCategory),
    'brand': ValueConfidenceToJSON(value.brand),
    'condition': ValueConfidenceToJSON(value.condition),
    'colors': CreateAiCategorizeResponseColorsToJSON(value.colors),
    'size': ValueConfidenceToJSON(value.size),
    'tags': CreateAiCategorizeResponseColorsToJSON(value.tags),
    'suggestedTitle': ValueConfidenceToJSON(value.suggestedTitle),
    'material': ValueConfidenceToJSON(value.material),
    'style': ValueConfidenceToJSON(value.style),
    'pattern': ValueConfidenceToJSON(value.pattern),
    'department': ValueConfidenceToJSON(value.department),
    'gender': ValueConfidenceToJSON(value.gender),
    'itemType': ValueConfidenceToJSON(value.itemType),
    'sizeSystem': ValueConfidenceToJSON(value.sizeSystem),
  };
}

