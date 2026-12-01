import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePayoutIdentityLinkResponseData,
  CreatePayoutIdentityLinkResponseDataFromJSON,
  CreatePayoutIdentityLinkResponseDataFromJSONTyped,
  CreatePayoutIdentityLinkResponseDataToJSON,
} from './CreatePayoutIdentityLinkResponseData.ts';

export interface CreatePayoutIdentityLinkResponse {
  data: CreatePayoutIdentityLinkResponseData;
}

export function CreatePayoutIdentityLinkResponseFromJSON(json: any): CreatePayoutIdentityLinkResponse {
  return CreatePayoutIdentityLinkResponseFromJSONTyped(json, false);
}

export function CreatePayoutIdentityLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutIdentityLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePayoutIdentityLinkResponseDataFromJSON(json['data']),
  };
}

export function CreatePayoutIdentityLinkResponseToJSON(value?: CreatePayoutIdentityLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePayoutIdentityLinkResponseDataToJSON(value.data),
  };
}

