import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorldHomeGuestbookResponseData,
  DeleteWorldHomeGuestbookResponseDataFromJSON,
  DeleteWorldHomeGuestbookResponseDataFromJSONTyped,
  DeleteWorldHomeGuestbookResponseDataToJSON,
} from './DeleteWorldHomeGuestbookResponseData.ts';

export interface DeleteWorldHomeGuestbookResponse {
  data: DeleteWorldHomeGuestbookResponseData;
}

export function DeleteWorldHomeGuestbookResponseFromJSON(json: any): DeleteWorldHomeGuestbookResponse {
  return DeleteWorldHomeGuestbookResponseFromJSONTyped(json, false);
}

export function DeleteWorldHomeGuestbookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldHomeGuestbookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorldHomeGuestbookResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorldHomeGuestbookResponseToJSON(value?: DeleteWorldHomeGuestbookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorldHomeGuestbookResponseDataToJSON(value.data),
  };
}

