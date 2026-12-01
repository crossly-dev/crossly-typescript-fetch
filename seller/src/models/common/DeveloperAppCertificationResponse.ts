import { exists, mapValues } from '../../runtime.ts';
import {
  DeveloperAppCertificationResponseData,
  DeveloperAppCertificationResponseDataFromJSON,
  DeveloperAppCertificationResponseDataFromJSONTyped,
  DeveloperAppCertificationResponseDataToJSON,
} from './DeveloperAppCertificationResponseData.ts';

export interface DeveloperAppCertificationResponse {
  data: DeveloperAppCertificationResponseData;
}

export function DeveloperAppCertificationResponseFromJSON(json: any): DeveloperAppCertificationResponse {
  return DeveloperAppCertificationResponseFromJSONTyped(json, false);
}

export function DeveloperAppCertificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppCertificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeveloperAppCertificationResponseDataFromJSON(json['data']),
  };
}

export function DeveloperAppCertificationResponseToJSON(value?: DeveloperAppCertificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeveloperAppCertificationResponseDataToJSON(value.data),
  };
}

