import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldBadgeProfileResponseData,
  UpdateWorldBadgeProfileResponseDataFromJSON,
  UpdateWorldBadgeProfileResponseDataFromJSONTyped,
  UpdateWorldBadgeProfileResponseDataToJSON,
} from './UpdateWorldBadgeProfileResponseData.ts';

export interface UpdateWorldBadgeProfileResponse {
  data: UpdateWorldBadgeProfileResponseData;
}

export function UpdateWorldBadgeProfileResponseFromJSON(json: any): UpdateWorldBadgeProfileResponse {
  return UpdateWorldBadgeProfileResponseFromJSONTyped(json, false);
}

export function UpdateWorldBadgeProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldBadgeProfileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldBadgeProfileResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldBadgeProfileResponseToJSON(value?: UpdateWorldBadgeProfileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldBadgeProfileResponseDataToJSON(value.data),
  };
}

