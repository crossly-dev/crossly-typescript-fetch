import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingControlResponseData,
  GetFundingControlResponseDataFromJSON,
  GetFundingControlResponseDataFromJSONTyped,
  GetFundingControlResponseDataToJSON,
} from './GetFundingControlResponseData.ts';

export interface GetFundingControlResponse {
  data: GetFundingControlResponseData;
}

export function GetFundingControlResponseFromJSON(json: any): GetFundingControlResponse {
  return GetFundingControlResponseFromJSONTyped(json, false);
}

export function GetFundingControlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetFundingControlResponseDataFromJSON(json['data']),
  };
}

export function GetFundingControlResponseToJSON(value?: GetFundingControlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetFundingControlResponseDataToJSON(value.data),
  };
}

