import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingSpendableResponseData,
  GetFundingSpendableResponseDataFromJSON,
  GetFundingSpendableResponseDataFromJSONTyped,
  GetFundingSpendableResponseDataToJSON,
} from './GetFundingSpendableResponseData.ts';

export interface GetFundingSpendableResponse {
  data: GetFundingSpendableResponseData;
}

export function GetFundingSpendableResponseFromJSON(json: any): GetFundingSpendableResponse {
  return GetFundingSpendableResponseFromJSONTyped(json, false);
}

export function GetFundingSpendableResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingSpendableResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingSpendableResponseDataFromJSON(json['data']),
  };
}

export function GetFundingSpendableResponseToJSON(value?: GetFundingSpendableResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingSpendableResponseDataToJSON(value.data),
  };
}

