import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldMarketListingResponseData,
  DeleteWorldMarketListingResponseDataFromJSON,
  DeleteWorldMarketListingResponseDataFromJSONTyped,
  DeleteWorldMarketListingResponseDataToJSON,
} from './DeleteWorldMarketListingResponseData.ts';

export interface DeleteWorldMarketListingResponse {
  data: DeleteWorldMarketListingResponseData;
}

export function DeleteWorldMarketListingResponseFromJSON(json: any): DeleteWorldMarketListingResponse {
  return DeleteWorldMarketListingResponseFromJSONTyped(json, false);
}

export function DeleteWorldMarketListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldMarketListingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldMarketListingResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldMarketListingResponseToJSON(value?: DeleteWorldMarketListingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldMarketListingResponseDataToJSON(value.data),
  };
}

