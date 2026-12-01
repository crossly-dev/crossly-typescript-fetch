import { exists, mapValues } from '../../runtime.ts';
import {
  ShareImageResponseData,
  ShareImageResponseDataFromJSON,
  ShareImageResponseDataFromJSONTyped,
  ShareImageResponseDataToJSON,
} from './ShareImageResponseData.ts';

export interface ShareImageResponse {
  data: ShareImageResponseData;
}

export function ShareImageResponseFromJSON(json: any): ShareImageResponse {
  return ShareImageResponseFromJSONTyped(json, false);
}

export function ShareImageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ShareImageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ShareImageResponseDataFromJSON(json['data']),
  };
}

export function ShareImageResponseToJSON(value?: ShareImageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ShareImageResponseDataToJSON(value.data),
  };
}

