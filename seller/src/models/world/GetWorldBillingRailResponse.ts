import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldRailResponse,
  GetWorldRailResponseFromJSON,
  GetWorldRailResponseFromJSONTyped,
  GetWorldRailResponseToJSON,
} from './GetWorldRailResponse.ts';

export interface GetWorldBillingRailResponse {
  data: GetWorldRailResponse;
}

export function GetWorldBillingRailResponseFromJSON(json: any): GetWorldBillingRailResponse {
  return GetWorldBillingRailResponseFromJSONTyped(json, false);
}

export function GetWorldBillingRailResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldBillingRailResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldRailResponseFromJSON(json['data']),
  };
}

export function GetWorldBillingRailResponseToJSON(value?: GetWorldBillingRailResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldRailResponseToJSON(value.data),
  };
}

