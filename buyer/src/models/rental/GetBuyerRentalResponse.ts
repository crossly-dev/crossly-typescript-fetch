import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerRentalResponseData,
  GetBuyerRentalResponseDataFromJSON,
  GetBuyerRentalResponseDataFromJSONTyped,
  GetBuyerRentalResponseDataToJSON,
} from './GetBuyerRentalResponseData.ts';

export interface GetBuyerRentalResponse {
  data: GetBuyerRentalResponseData;
}

export function GetBuyerRentalResponseFromJSON(json: any): GetBuyerRentalResponse {
  return GetBuyerRentalResponseFromJSONTyped(json, false);
}

export function GetBuyerRentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerRentalResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerRentalResponseToJSON(value?: GetBuyerRentalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerRentalResponseDataToJSON(value.data),
  };
}

