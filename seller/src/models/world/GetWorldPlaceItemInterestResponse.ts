import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPlaceItemInterestResponseData,
  GetWorldPlaceItemInterestResponseDataFromJSON,
  GetWorldPlaceItemInterestResponseDataFromJSONTyped,
  GetWorldPlaceItemInterestResponseDataToJSON,
} from './GetWorldPlaceItemInterestResponseData.ts';

export interface GetWorldPlaceItemInterestResponse {
  data: GetWorldPlaceItemInterestResponseData;
}

export function GetWorldPlaceItemInterestResponseFromJSON(json: any): GetWorldPlaceItemInterestResponse {
  return GetWorldPlaceItemInterestResponseFromJSONTyped(json, false);
}

export function GetWorldPlaceItemInterestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceItemInterestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldPlaceItemInterestResponseDataFromJSON(json['data']),
  };
}

export function GetWorldPlaceItemInterestResponseToJSON(value?: GetWorldPlaceItemInterestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldPlaceItemInterestResponseDataToJSON(value.data),
  };
}

