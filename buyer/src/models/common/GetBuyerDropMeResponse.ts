import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerDropJoinResponseMe,
  CreateBuyerDropJoinResponseMeFromJSON,
  CreateBuyerDropJoinResponseMeFromJSONTyped,
  CreateBuyerDropJoinResponseMeToJSON,
} from './CreateBuyerDropJoinResponseMe.ts';

export interface GetBuyerDropMeResponse {
  me: CreateBuyerDropJoinResponseMe;
}

export function GetBuyerDropMeResponseFromJSON(json: any): GetBuyerDropMeResponse {
  return GetBuyerDropMeResponseFromJSONTyped(json, false);
}

export function GetBuyerDropMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerDropMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'me': CreateBuyerDropJoinResponseMeFromJSON(json['me']),
  };
}

export function GetBuyerDropMeResponseToJSON(value?: GetBuyerDropMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'me': CreateBuyerDropJoinResponseMeToJSON(value.me),
  };
}

