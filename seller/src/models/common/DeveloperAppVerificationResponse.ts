import { exists, mapValues } from '../../runtime.ts';
import {
  DeveloperAppVerificationResponseData,
  DeveloperAppVerificationResponseDataFromJSON,
  DeveloperAppVerificationResponseDataFromJSONTyped,
  DeveloperAppVerificationResponseDataToJSON,
} from './DeveloperAppVerificationResponseData.ts';

export interface DeveloperAppVerificationResponse {
  data: DeveloperAppVerificationResponseData;
}

export function DeveloperAppVerificationResponseFromJSON(json: any): DeveloperAppVerificationResponse {
  return DeveloperAppVerificationResponseFromJSONTyped(json, false);
}

export function DeveloperAppVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppVerificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeveloperAppVerificationResponseDataFromJSON(json['data']),
  };
}

export function DeveloperAppVerificationResponseToJSON(value?: DeveloperAppVerificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeveloperAppVerificationResponseDataToJSON(value.data),
  };
}

