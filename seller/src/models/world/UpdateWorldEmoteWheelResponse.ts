import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldEmoteWheelResponseData,
  UpdateWorldEmoteWheelResponseDataFromJSON,
  UpdateWorldEmoteWheelResponseDataFromJSONTyped,
  UpdateWorldEmoteWheelResponseDataToJSON,
} from './UpdateWorldEmoteWheelResponseData.ts';

export interface UpdateWorldEmoteWheelResponse {
  data: UpdateWorldEmoteWheelResponseData;
}

export function UpdateWorldEmoteWheelResponseFromJSON(json: any): UpdateWorldEmoteWheelResponse {
  return UpdateWorldEmoteWheelResponseFromJSONTyped(json, false);
}

export function UpdateWorldEmoteWheelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldEmoteWheelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldEmoteWheelResponseDataFromJSON(json['data']),
  };
}

export function UpdateWorldEmoteWheelResponseToJSON(value?: UpdateWorldEmoteWheelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldEmoteWheelResponseDataToJSON(value.data),
  };
}

