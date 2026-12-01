import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldHomeGuestbookResponseData,
  CreateWorldHomeGuestbookResponseDataFromJSON,
  CreateWorldHomeGuestbookResponseDataFromJSONTyped,
  CreateWorldHomeGuestbookResponseDataToJSON,
} from './CreateWorldHomeGuestbookResponseData.ts';

export interface CreateWorldHomeGuestbookResponse {
  data: CreateWorldHomeGuestbookResponseData;
}

export function CreateWorldHomeGuestbookResponseFromJSON(json: any): CreateWorldHomeGuestbookResponse {
  return CreateWorldHomeGuestbookResponseFromJSONTyped(json, false);
}

export function CreateWorldHomeGuestbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeGuestbookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldHomeGuestbookResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldHomeGuestbookResponseToJSON(value?: CreateWorldHomeGuestbookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldHomeGuestbookResponseDataToJSON(value.data),
  };
}

