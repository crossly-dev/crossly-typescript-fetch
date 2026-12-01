import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiMagicListingResponsePriceRangeValue,
  CreateAiMagicListingResponsePriceRangeValueFromJSON,
  CreateAiMagicListingResponsePriceRangeValueFromJSONTyped,
  CreateAiMagicListingResponsePriceRangeValueToJSON,
} from './CreateAiMagicListingResponsePriceRangeValue.ts';

export interface CreateAiMagicListingResponsePriceRange {
  value: CreateAiMagicListingResponsePriceRangeValue;
  confidence: number;
}

export function CreateAiMagicListingResponsePriceRangeFromJSON(json: any): CreateAiMagicListingResponsePriceRange {
  return CreateAiMagicListingResponsePriceRangeFromJSONTyped(json, false);
}

export function CreateAiMagicListingResponsePriceRangeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingResponsePriceRange {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': CreateAiMagicListingResponsePriceRangeValueFromJSON(json['value']),
    'confidence': json['confidence'],
  };
}

export function CreateAiMagicListingResponsePriceRangeToJSON(value?: CreateAiMagicListingResponsePriceRange | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': CreateAiMagicListingResponsePriceRangeValueToJSON(value.value),
    'confidence': value.confidence,
  };
}

