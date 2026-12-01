import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldAssistantStatusResponseData,
  GetWorldAssistantStatusResponseDataFromJSON,
  GetWorldAssistantStatusResponseDataFromJSONTyped,
  GetWorldAssistantStatusResponseDataToJSON,
} from './GetWorldAssistantStatusResponseData.ts';

export interface GetWorldAssistantStatusResponse {
  data: GetWorldAssistantStatusResponseData;
}

export function GetWorldAssistantStatusResponseFromJSON(json: any): GetWorldAssistantStatusResponse {
  return GetWorldAssistantStatusResponseFromJSONTyped(json, false);
}

export function GetWorldAssistantStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAssistantStatusResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldAssistantStatusResponseDataFromJSON(json['data']),
  };
}

export function GetWorldAssistantStatusResponseToJSON(value?: GetWorldAssistantStatusResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldAssistantStatusResponseDataToJSON(value.data),
  };
}

