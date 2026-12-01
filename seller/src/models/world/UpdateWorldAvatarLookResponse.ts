import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldAvatarLookResponseData,
  UpdateWorldAvatarLookResponseDataFromJSON,
  UpdateWorldAvatarLookResponseDataFromJSONTyped,
  UpdateWorldAvatarLookResponseDataToJSON,
} from './UpdateWorldAvatarLookResponseData.ts';

export interface UpdateWorldAvatarLookResponse {
  data: UpdateWorldAvatarLookResponseData;
}

export function UpdateWorldAvatarLookResponseFromJSON(json: any): UpdateWorldAvatarLookResponse {
  return UpdateWorldAvatarLookResponseFromJSONTyped(json, false);
}

export function UpdateWorldAvatarLookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarLookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldAvatarLookResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldAvatarLookResponseToJSON(value?: UpdateWorldAvatarLookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldAvatarLookResponseDataToJSON(value.data),
  };
}

