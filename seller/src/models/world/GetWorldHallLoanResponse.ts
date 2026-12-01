import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHallLoanResponseData,
  GetWorldHallLoanResponseDataFromJSON,
  GetWorldHallLoanResponseDataFromJSONTyped,
  GetWorldHallLoanResponseDataToJSON,
} from './GetWorldHallLoanResponseData.ts';

export interface GetWorldHallLoanResponse {
  data: GetWorldHallLoanResponseData;
}

export function GetWorldHallLoanResponseFromJSON(json: any): GetWorldHallLoanResponse {
  return GetWorldHallLoanResponseFromJSONTyped(json, false);
}

export function GetWorldHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldHallLoanResponseDataFromJSON(json['data']),
  };
}

export function GetWorldHallLoanResponseToJSON(value?: GetWorldHallLoanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldHallLoanResponseDataToJSON(value.data),
  };
}

