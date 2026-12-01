import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingOfferResponseData,
  GetFundingOfferResponseDataFromJSON,
  GetFundingOfferResponseDataFromJSONTyped,
  GetFundingOfferResponseDataToJSON,
} from './GetFundingOfferResponseData.ts';

export interface GetFundingOfferResponse {
  data: GetFundingOfferResponseData;
}

export function GetFundingOfferResponseFromJSON(json: any): GetFundingOfferResponse {
  return GetFundingOfferResponseFromJSONTyped(json, false);
}

export function GetFundingOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingOfferResponseDataFromJSON(json['data']),
  };
}

export function GetFundingOfferResponseToJSON(value?: GetFundingOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingOfferResponseDataToJSON(value.data),
  };
}

