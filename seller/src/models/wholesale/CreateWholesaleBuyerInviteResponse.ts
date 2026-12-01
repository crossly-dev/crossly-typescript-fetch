import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWholesaleBuyerInviteResponseData,
  CreateWholesaleBuyerInviteResponseDataFromJSON,
  CreateWholesaleBuyerInviteResponseDataFromJSONTyped,
  CreateWholesaleBuyerInviteResponseDataToJSON,
} from './CreateWholesaleBuyerInviteResponseData.ts';

export interface CreateWholesaleBuyerInviteResponse {
  data: CreateWholesaleBuyerInviteResponseData;
}

export function CreateWholesaleBuyerInviteResponseFromJSON(json: any): CreateWholesaleBuyerInviteResponse {
  return CreateWholesaleBuyerInviteResponseFromJSONTyped(json, false);
}

export function CreateWholesaleBuyerInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWholesaleBuyerInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateWholesaleBuyerInviteResponseToJSON(value?: CreateWholesaleBuyerInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWholesaleBuyerInviteResponseDataToJSON(value.data),
  };
}

