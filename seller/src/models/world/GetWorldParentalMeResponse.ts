import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldParentalMeResponseData,
  GetWorldParentalMeResponseDataFromJSON,
  GetWorldParentalMeResponseDataFromJSONTyped,
  GetWorldParentalMeResponseDataToJSON,
} from './GetWorldParentalMeResponseData.ts';

export interface GetWorldParentalMeResponse {
  data: GetWorldParentalMeResponseData;
}

export function GetWorldParentalMeResponseFromJSON(json: any): GetWorldParentalMeResponse {
  return GetWorldParentalMeResponseFromJSONTyped(json, false);
}

export function GetWorldParentalMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldParentalMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldParentalMeResponseDataFromJSON(json['data']),
  };
}

export function GetWorldParentalMeResponseToJSON(value?: GetWorldParentalMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldParentalMeResponseDataToJSON(value.data),
  };
}

