import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingSearchParseRequest {
  q: string;
}

export function CreateListingSearchParseRequestFromJSON(json: any): CreateListingSearchParseRequest {
  return CreateListingSearchParseRequestFromJSONTyped(json, false);
}

export function CreateListingSearchParseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'q': json['q'],
  };
}

export function CreateListingSearchParseRequestToJSON(value?: CreateListingSearchParseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'q': value.q,
  };
}

