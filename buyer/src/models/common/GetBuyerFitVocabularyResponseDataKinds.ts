import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerFitVocabularyResponseDataKinds {
  key: string;
  label: string;
  measures: Array<{ [key: string]: any; }>;
}

export function GetBuyerFitVocabularyResponseDataKindsFromJSON(json: any): GetBuyerFitVocabularyResponseDataKinds {
  return GetBuyerFitVocabularyResponseDataKindsFromJSONTyped(json, false);
}

export function GetBuyerFitVocabularyResponseDataKindsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerFitVocabularyResponseDataKinds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'measures': json['measures'],
  };
}

export function GetBuyerFitVocabularyResponseDataKindsToJSON(value?: GetBuyerFitVocabularyResponseDataKinds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'measures': value.measures,
  };
}

