import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerHomePlaceableResponseData,
  GetBuyerHomePlaceableResponseDataFromJSON,
  GetBuyerHomePlaceableResponseDataFromJSONTyped,
  GetBuyerHomePlaceableResponseDataToJSON,
} from './GetBuyerHomePlaceableResponseData.ts';

export interface GetBuyerHomePlaceableResponse {
  data: GetBuyerHomePlaceableResponseData;
}

export function GetBuyerHomePlaceableResponseFromJSON(json: any): GetBuyerHomePlaceableResponse {
  return GetBuyerHomePlaceableResponseFromJSONTyped(json, false);
}

export function GetBuyerHomePlaceableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerHomePlaceableResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerHomePlaceableResponseToJSON(value?: GetBuyerHomePlaceableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerHomePlaceableResponseDataToJSON(value.data),
  };
}

