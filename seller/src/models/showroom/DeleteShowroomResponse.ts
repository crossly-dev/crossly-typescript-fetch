import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteShowroomResponseData,
  DeleteShowroomResponseDataFromJSON,
  DeleteShowroomResponseDataFromJSONTyped,
  DeleteShowroomResponseDataToJSON,
} from './DeleteShowroomResponseData.ts';

export interface DeleteShowroomResponse {
  data: DeleteShowroomResponseData;
}

export function DeleteShowroomResponseFromJSON(json: any): DeleteShowroomResponse {
  return DeleteShowroomResponseFromJSONTyped(json, false);
}

export function DeleteShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteShowroomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteShowroomResponseDataFromJSON(json['data']),
  };
}

export function DeleteShowroomResponseToJSON(value?: DeleteShowroomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteShowroomResponseDataToJSON(value.data),
  };
}

