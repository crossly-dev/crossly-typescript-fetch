import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingSearchParseResponseFilters,
  CreateListingSearchParseResponseFiltersFromJSON,
  CreateListingSearchParseResponseFiltersFromJSONTyped,
  CreateListingSearchParseResponseFiltersToJSON,
} from './CreateListingSearchParseResponseFilters.ts';

export interface CreateListingSearchParseResponse {
  filters: CreateListingSearchParseResponseFilters;
  /**
   * One plain sentence: what the list now shows.
   */
  summary: string;
  /**
   * A short name for "Save as view".
   */
  suggestedViewName: string;
  /**
   * Keys the model returned that were invalid or unknown, left out.
   */
  dropped: Array<string>;
}

export function CreateListingSearchParseResponseFromJSON(json: any): CreateListingSearchParseResponse {
  return CreateListingSearchParseResponseFromJSONTyped(json, false);
}

export function CreateListingSearchParseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'filters': CreateListingSearchParseResponseFiltersFromJSON(json['filters']),
    'summary': json['summary'],
    'suggestedViewName': json['suggestedViewName'],
    'dropped': json['dropped'],
  };
}

export function CreateListingSearchParseResponseToJSON(value?: CreateListingSearchParseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'filters': CreateListingSearchParseResponseFiltersToJSON(value.filters),
    'summary': value.summary,
    'suggestedViewName': value.suggestedViewName,
    'dropped': value.dropped,
  };
}

