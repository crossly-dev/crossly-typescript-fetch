import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCaseResponseData,
  GetBuyerCaseResponseDataFromJSON,
  GetBuyerCaseResponseDataFromJSONTyped,
  GetBuyerCaseResponseDataToJSON,
} from './GetBuyerCaseResponseData.ts';

export interface GetBuyerCaseResponse {
  data: GetBuyerCaseResponseData;
}

export function GetBuyerCaseResponseFromJSON(json: any): GetBuyerCaseResponse {
  return GetBuyerCaseResponseFromJSONTyped(json, false);
}

export function GetBuyerCaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCaseResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCaseResponseToJSON(value?: GetBuyerCaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCaseResponseDataToJSON(value.data),
  };
}

