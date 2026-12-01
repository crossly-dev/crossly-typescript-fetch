import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteEventResponseData,
  DeleteEventResponseDataFromJSON,
  DeleteEventResponseDataFromJSONTyped,
  DeleteEventResponseDataToJSON,
} from './DeleteEventResponseData.ts';

export interface DeleteEventResponse {
  data: DeleteEventResponseData;
}

export function DeleteEventResponseFromJSON(json: any): DeleteEventResponse {
  return DeleteEventResponseFromJSONTyped(json, false);
}

export function DeleteEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteEventResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteEventResponseDataFromJSON(json['data']),
  };
}

export function DeleteEventResponseToJSON(value?: DeleteEventResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteEventResponseDataToJSON(value.data),
  };
}

