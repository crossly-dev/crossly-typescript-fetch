import { exists, mapValues } from '../../runtime.ts';
import {
  GetNetworkPoolResponseMember,
  GetNetworkPoolResponseMemberFromJSON,
  GetNetworkPoolResponseMemberFromJSONTyped,
  GetNetworkPoolResponseMemberToJSON,
} from './GetNetworkPoolResponseMember.ts';

export interface GetNetworkPoolResponse {
  member?: GetNetworkPoolResponseMember | null;
}

export function GetNetworkPoolResponseFromJSON(json: any): GetNetworkPoolResponse {
  return GetNetworkPoolResponseFromJSONTyped(json, false);
}

export function GetNetworkPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNetworkPoolResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'member': !exists(json, 'member') ? undefined : GetNetworkPoolResponseMemberFromJSON(json['member']),
  };
}

export function GetNetworkPoolResponseToJSON(value?: GetNetworkPoolResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'member': GetNetworkPoolResponseMemberToJSON(value.member),
  };
}

