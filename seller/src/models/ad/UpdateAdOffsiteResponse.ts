import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateAdOffsiteResponseData,
  UpdateAdOffsiteResponseDataFromJSON,
  UpdateAdOffsiteResponseDataFromJSONTyped,
  UpdateAdOffsiteResponseDataToJSON,
} from './UpdateAdOffsiteResponseData.ts';

export interface UpdateAdOffsiteResponse {
  data: UpdateAdOffsiteResponseData;
}

export function UpdateAdOffsiteResponseFromJSON(json: any): UpdateAdOffsiteResponse {
  return UpdateAdOffsiteResponseFromJSONTyped(json, false);
}

export function UpdateAdOffsiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAdOffsiteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateAdOffsiteResponseDataFromJSON(json['data']),
  };
}

export function UpdateAdOffsiteResponseToJSON(value?: UpdateAdOffsiteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateAdOffsiteResponseDataToJSON(value.data),
  };
}

