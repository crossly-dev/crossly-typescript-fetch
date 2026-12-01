import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerFitVocabularyResponseData,
  GetBuyerFitVocabularyResponseDataFromJSON,
  GetBuyerFitVocabularyResponseDataFromJSONTyped,
  GetBuyerFitVocabularyResponseDataToJSON,
} from './GetBuyerFitVocabularyResponseData.ts';

export interface GetBuyerFitVocabularyResponse {
  data: GetBuyerFitVocabularyResponseData;
}

export function GetBuyerFitVocabularyResponseFromJSON(json: any): GetBuyerFitVocabularyResponse {
  return GetBuyerFitVocabularyResponseFromJSONTyped(json, false);
}

export function GetBuyerFitVocabularyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerFitVocabularyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerFitVocabularyResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerFitVocabularyResponseToJSON(value?: GetBuyerFitVocabularyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerFitVocabularyResponseDataToJSON(value.data),
  };
}

