import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorEntitlementResponseData,
  GetCreatorEntitlementResponseDataFromJSON,
  GetCreatorEntitlementResponseDataFromJSONTyped,
  GetCreatorEntitlementResponseDataToJSON,
} from './GetCreatorEntitlementResponseData.ts';

export interface GetCreatorEntitlementResponse {
  data?: GetCreatorEntitlementResponseData;
}

export function GetCreatorEntitlementResponseFromJSON(json: any): GetCreatorEntitlementResponse {
  return GetCreatorEntitlementResponseFromJSONTyped(json, false);
}

export function GetCreatorEntitlementResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorEntitlementResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetCreatorEntitlementResponseDataFromJSON(json['data']),
  };
}

export function GetCreatorEntitlementResponseToJSON(value?: GetCreatorEntitlementResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetCreatorEntitlementResponseDataToJSON(value.data),
  };
}

