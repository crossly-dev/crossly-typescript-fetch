import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateShowroom2ResponseData,
  UpdateShowroom2ResponseDataFromJSON,
  UpdateShowroom2ResponseDataFromJSONTyped,
  UpdateShowroom2ResponseDataToJSON,
} from '../showroom2/UpdateShowroom2ResponseData.ts';

export interface UpdateShowroomResponse {
  data: UpdateShowroom2ResponseData;
  changed: boolean;
}

export function UpdateShowroomResponseFromJSON(json: any): UpdateShowroomResponse {
  return UpdateShowroomResponseFromJSONTyped(json, false);
}

export function UpdateShowroomResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateShowroom2ResponseDataFromJSON(json['data']),
    'changed': json['changed'],
  };
}

export function UpdateShowroomResponseToJSON(value?: UpdateShowroomResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateShowroom2ResponseDataToJSON(value.data),
    'changed': value.changed,
  };
}

