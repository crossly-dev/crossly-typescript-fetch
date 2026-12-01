import { exists, mapValues } from '../../runtime.ts';
import {
  CreateApprovalDecideResponseData,
  CreateApprovalDecideResponseDataFromJSON,
  CreateApprovalDecideResponseDataFromJSONTyped,
  CreateApprovalDecideResponseDataToJSON,
} from './CreateApprovalDecideResponseData.ts';

export interface CreateApprovalDecideResponse {
  data: CreateApprovalDecideResponseData;
}

export function CreateApprovalDecideResponseFromJSON(json: any): CreateApprovalDecideResponse {
  return CreateApprovalDecideResponseFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateApprovalDecideResponseDataFromJSON(json['data']),
  };
}

export function CreateApprovalDecideResponseToJSON(value?: CreateApprovalDecideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateApprovalDecideResponseDataToJSON(value.data),
  };
}

