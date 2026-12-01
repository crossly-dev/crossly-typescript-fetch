import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingWordCheckResponseData,
  CreateListingWordCheckResponseDataFromJSON,
  CreateListingWordCheckResponseDataFromJSONTyped,
  CreateListingWordCheckResponseDataToJSON,
} from './CreateListingWordCheckResponseData.ts';

export interface CreateListingWordCheckResponse {
  data: CreateListingWordCheckResponseData;
}

export function CreateListingWordCheckResponseFromJSON(json: any): CreateListingWordCheckResponse {
  return CreateListingWordCheckResponseFromJSONTyped(json, false);
}

export function CreateListingWordCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordCheckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingWordCheckResponseDataFromJSON(json['data']),
  };
}

export function CreateListingWordCheckResponseToJSON(value?: CreateListingWordCheckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingWordCheckResponseDataToJSON(value.data),
  };
}

