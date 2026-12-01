import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingLineResponseData,
  GetFundingLineResponseDataFromJSON,
  GetFundingLineResponseDataFromJSONTyped,
  GetFundingLineResponseDataToJSON,
} from './GetFundingLineResponseData.ts';

export interface GetFundingLineResponse {
  data: GetFundingLineResponseData;
}

export function GetFundingLineResponseFromJSON(json: any): GetFundingLineResponse {
  return GetFundingLineResponseFromJSONTyped(json, false);
}

export function GetFundingLineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingLineResponseDataFromJSON(json['data']),
  };
}

export function GetFundingLineResponseToJSON(value?: GetFundingLineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingLineResponseDataToJSON(value.data),
  };
}

