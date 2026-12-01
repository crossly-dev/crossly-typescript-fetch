import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteDeviceResponseData,
  DeleteDeviceResponseDataFromJSON,
  DeleteDeviceResponseDataFromJSONTyped,
  DeleteDeviceResponseDataToJSON,
} from './DeleteDeviceResponseData.ts';

export interface DeleteDeviceResponse {
  data: DeleteDeviceResponseData;
}

export function DeleteDeviceResponseFromJSON(json: any): DeleteDeviceResponse {
  return DeleteDeviceResponseFromJSONTyped(json, false);
}

export function DeleteDeviceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDeviceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteDeviceResponseDataFromJSON(json['data']),
  };
}

export function DeleteDeviceResponseToJSON(value?: DeleteDeviceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteDeviceResponseDataToJSON(value.data),
  };
}

