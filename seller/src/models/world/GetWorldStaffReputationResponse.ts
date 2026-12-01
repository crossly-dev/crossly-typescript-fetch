import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStaffReputationResponseData,
  GetWorldStaffReputationResponseDataFromJSON,
  GetWorldStaffReputationResponseDataFromJSONTyped,
  GetWorldStaffReputationResponseDataToJSON,
} from './GetWorldStaffReputationResponseData.ts';

export interface GetWorldStaffReputationResponse {
  data: GetWorldStaffReputationResponseData;
}

export function GetWorldStaffReputationResponseFromJSON(json: any): GetWorldStaffReputationResponse {
  return GetWorldStaffReputationResponseFromJSONTyped(json, false);
}

export function GetWorldStaffReputationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStaffReputationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldStaffReputationResponseDataFromJSON(json['data']),
  };
}

export function GetWorldStaffReputationResponseToJSON(value?: GetWorldStaffReputationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldStaffReputationResponseDataToJSON(value.data),
  };
}

