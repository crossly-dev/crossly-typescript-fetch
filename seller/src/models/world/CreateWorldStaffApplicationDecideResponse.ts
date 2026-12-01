import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldStaffApplicationDecideResponseData,
  CreateWorldStaffApplicationDecideResponseDataFromJSON,
  CreateWorldStaffApplicationDecideResponseDataFromJSONTyped,
  CreateWorldStaffApplicationDecideResponseDataToJSON,
} from './CreateWorldStaffApplicationDecideResponseData.ts';

export interface CreateWorldStaffApplicationDecideResponse {
  data: CreateWorldStaffApplicationDecideResponseData;
}

export function CreateWorldStaffApplicationDecideResponseFromJSON(json: any): CreateWorldStaffApplicationDecideResponse {
  return CreateWorldStaffApplicationDecideResponseFromJSONTyped(json, false);
}

export function CreateWorldStaffApplicationDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffApplicationDecideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldStaffApplicationDecideResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldStaffApplicationDecideResponseToJSON(value?: CreateWorldStaffApplicationDecideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldStaffApplicationDecideResponseDataToJSON(value.data),
  };
}

