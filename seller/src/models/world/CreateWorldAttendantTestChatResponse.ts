import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldAttendantTestChatResponseData,
  CreateWorldAttendantTestChatResponseDataFromJSON,
  CreateWorldAttendantTestChatResponseDataFromJSONTyped,
  CreateWorldAttendantTestChatResponseDataToJSON,
} from './CreateWorldAttendantTestChatResponseData.ts';

export interface CreateWorldAttendantTestChatResponse {
  data: CreateWorldAttendantTestChatResponseData;
}

export function CreateWorldAttendantTestChatResponseFromJSON(json: any): CreateWorldAttendantTestChatResponse {
  return CreateWorldAttendantTestChatResponseFromJSONTyped(json, false);
}

export function CreateWorldAttendantTestChatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldAttendantTestChatResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldAttendantTestChatResponseToJSON(value?: CreateWorldAttendantTestChatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldAttendantTestChatResponseDataToJSON(value.data),
  };
}

