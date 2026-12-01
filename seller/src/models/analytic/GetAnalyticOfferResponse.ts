import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOfferResponseData,
  GetAnalyticOfferResponseDataFromJSON,
  GetAnalyticOfferResponseDataFromJSONTyped,
  GetAnalyticOfferResponseDataToJSON,
} from './GetAnalyticOfferResponseData.ts';

export interface GetAnalyticOfferResponse {
  data: GetAnalyticOfferResponseData;
}

export function GetAnalyticOfferResponseFromJSON(json: any): GetAnalyticOfferResponse {
  return GetAnalyticOfferResponseFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAnalyticOfferResponseDataFromJSON(json['data']),
  };
}

export function GetAnalyticOfferResponseToJSON(value?: GetAnalyticOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAnalyticOfferResponseDataToJSON(value.data),
  };
}

