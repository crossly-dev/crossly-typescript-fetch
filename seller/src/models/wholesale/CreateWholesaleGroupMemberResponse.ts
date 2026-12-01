import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleGroupMemberResponseData,
  CreateWholesaleGroupMemberResponseDataFromJSON,
  CreateWholesaleGroupMemberResponseDataFromJSONTyped,
  CreateWholesaleGroupMemberResponseDataToJSON,
} from './CreateWholesaleGroupMemberResponseData.ts';

export interface CreateWholesaleGroupMemberResponse {
  data: CreateWholesaleGroupMemberResponseData;
}

export function CreateWholesaleGroupMemberResponseFromJSON(json: any): CreateWholesaleGroupMemberResponse {
  return CreateWholesaleGroupMemberResponseFromJSONTyped(json, false);
}

export function CreateWholesaleGroupMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupMemberResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleGroupMemberResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleGroupMemberResponseToJSON(value?: CreateWholesaleGroupMemberResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleGroupMemberResponseDataToJSON(value.data),
  };
}

