import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStreetOwnedResponseData,
  GetWorldStreetOwnedResponseDataFromJSON,
  GetWorldStreetOwnedResponseDataFromJSONTyped,
  GetWorldStreetOwnedResponseDataToJSON,
} from './GetWorldStreetOwnedResponseData.ts';

export interface GetWorldStreetOwnedResponse {
  data: GetWorldStreetOwnedResponseData;
}

export function GetWorldStreetOwnedResponseFromJSON(json: any): GetWorldStreetOwnedResponse {
  return GetWorldStreetOwnedResponseFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldStreetOwnedResponseDataFromJSON(json['data']),
  };
}

export function GetWorldStreetOwnedResponseToJSON(value?: GetWorldStreetOwnedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldStreetOwnedResponseDataToJSON(value.data),
  };
}

