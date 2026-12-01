import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldRoomFunnelResponseData,
  GetWorldRoomFunnelResponseDataFromJSON,
  GetWorldRoomFunnelResponseDataFromJSONTyped,
  GetWorldRoomFunnelResponseDataToJSON,
} from './GetWorldRoomFunnelResponseData.ts';

export interface GetWorldRoomFunnelResponse {
  data: GetWorldRoomFunnelResponseData;
}

export function GetWorldRoomFunnelResponseFromJSON(json: any): GetWorldRoomFunnelResponse {
  return GetWorldRoomFunnelResponseFromJSONTyped(json, false);
}

export function GetWorldRoomFunnelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRoomFunnelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldRoomFunnelResponseDataFromJSON(json['data']),
  };
}

export function GetWorldRoomFunnelResponseToJSON(value?: GetWorldRoomFunnelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldRoomFunnelResponseDataToJSON(value.data),
  };
}

