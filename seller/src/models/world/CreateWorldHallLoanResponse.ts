import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldHallLoanResponseData,
  CreateWorldHallLoanResponseDataFromJSON,
  CreateWorldHallLoanResponseDataFromJSONTyped,
  CreateWorldHallLoanResponseDataToJSON,
} from './CreateWorldHallLoanResponseData.ts';

export interface CreateWorldHallLoanResponse {
  data: CreateWorldHallLoanResponseData;
}

export function CreateWorldHallLoanResponseFromJSON(json: any): CreateWorldHallLoanResponse {
  return CreateWorldHallLoanResponseFromJSONTyped(json, false);
}

export function CreateWorldHallLoanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHallLoanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldHallLoanResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldHallLoanResponseToJSON(value?: CreateWorldHallLoanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldHallLoanResponseDataToJSON(value.data),
  };
}

