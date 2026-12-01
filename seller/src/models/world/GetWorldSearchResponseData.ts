import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldSearchResponseDataResults,
  GetWorldSearchResponseDataResultsFromJSON,
  GetWorldSearchResponseDataResultsFromJSONTyped,
  GetWorldSearchResponseDataResultsToJSON,
} from './GetWorldSearchResponseDataResults.ts';
import {
  GetWorldSearchResponseDataSuggestion,
  GetWorldSearchResponseDataSuggestionFromJSON,
  GetWorldSearchResponseDataSuggestionFromJSONTyped,
  GetWorldSearchResponseDataSuggestionToJSON,
} from './GetWorldSearchResponseDataSuggestion.ts';

export interface GetWorldSearchResponseData {
  q: string;
  generatedAt: string;
  results: Array<GetWorldSearchResponseDataResults>;
  suggestion?: GetWorldSearchResponseDataSuggestion | null;
}

export function GetWorldSearchResponseDataFromJSON(json: any): GetWorldSearchResponseData {
  return GetWorldSearchResponseDataFromJSONTyped(json, false);
}

export function GetWorldSearchResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSearchResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'q': json['q'],
    'generatedAt': json['generatedAt'],
    'results': ((json['results'] as Array<any>).map(GetWorldSearchResponseDataResultsFromJSON)),
    'suggestion': !exists(json, 'suggestion') ? undefined : GetWorldSearchResponseDataSuggestionFromJSON(json['suggestion']),
  };
}

export function GetWorldSearchResponseDataToJSON(value?: GetWorldSearchResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'q': value.q,
    'generatedAt': value.generatedAt,
    'results': ((value.results as Array<any>).map(GetWorldSearchResponseDataResultsToJSON)),
    'suggestion': GetWorldSearchResponseDataSuggestionToJSON(value.suggestion),
  };
}

