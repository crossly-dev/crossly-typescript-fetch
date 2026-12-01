import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiMagicListingResponseSuggestedPrice {
  value: number;
  confidence: number;
}

export function CreateAiMagicListingResponseSuggestedPriceFromJSON(json: any): CreateAiMagicListingResponseSuggestedPrice {
  return CreateAiMagicListingResponseSuggestedPriceFromJSONTyped(json, false);
}

export function CreateAiMagicListingResponseSuggestedPriceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingResponseSuggestedPrice {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'confidence': json['confidence'],
  };
}

export function CreateAiMagicListingResponseSuggestedPriceToJSON(value?: CreateAiMagicListingResponseSuggestedPrice | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'confidence': value.confidence,
  };
}

