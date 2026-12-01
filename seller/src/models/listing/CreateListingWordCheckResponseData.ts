import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingWordCheckResponseDataResults,
  CreateListingWordCheckResponseDataResultsFromJSON,
  CreateListingWordCheckResponseDataResultsFromJSONTyped,
  CreateListingWordCheckResponseDataResultsToJSON,
} from './CreateListingWordCheckResponseDataResults.ts';

export interface CreateListingWordCheckResponseData {
  /**
   * Marketplaces a block hit stops.
   */
  blocked: Array<string>;
  results: Array<CreateListingWordCheckResponseDataResults>;
}

export function CreateListingWordCheckResponseDataFromJSON(json: any): CreateListingWordCheckResponseData {
  return CreateListingWordCheckResponseDataFromJSONTyped(json, false);
}

export function CreateListingWordCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordCheckResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'blocked': json['blocked'],
    'results': ((json['results'] as Array<any>).map(CreateListingWordCheckResponseDataResultsFromJSON)),
  };
}

export function CreateListingWordCheckResponseDataToJSON(value?: CreateListingWordCheckResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'blocked': value.blocked,
    'results': ((value.results as Array<any>).map(CreateListingWordCheckResponseDataResultsToJSON)),
  };
}

