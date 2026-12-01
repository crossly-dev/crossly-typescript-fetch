import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingIssueDismissResponseData,
  CreateListingIssueDismissResponseDataFromJSON,
  CreateListingIssueDismissResponseDataFromJSONTyped,
  CreateListingIssueDismissResponseDataToJSON,
} from './CreateListingIssueDismissResponseData.ts';

export interface CreateListingIssueDismissResponse {
  data: CreateListingIssueDismissResponseData;
}

export function CreateListingIssueDismissResponseFromJSON(json: any): CreateListingIssueDismissResponse {
  return CreateListingIssueDismissResponseFromJSONTyped(json, false);
}

export function CreateListingIssueDismissResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueDismissResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateListingIssueDismissResponseDataFromJSON(json['data']),
  };
}

export function CreateListingIssueDismissResponseToJSON(value?: CreateListingIssueDismissResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateListingIssueDismissResponseDataToJSON(value.data),
  };
}

