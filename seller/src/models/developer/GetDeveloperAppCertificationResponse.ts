import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppCertificationResponseData,
  GetDeveloperAppCertificationResponseDataFromJSON,
  GetDeveloperAppCertificationResponseDataFromJSONTyped,
  GetDeveloperAppCertificationResponseDataToJSON,
} from './GetDeveloperAppCertificationResponseData.ts';

export interface GetDeveloperAppCertificationResponse {
  data?: GetDeveloperAppCertificationResponseData | null;
}

export function GetDeveloperAppCertificationResponseFromJSON(json: any): GetDeveloperAppCertificationResponse {
  return GetDeveloperAppCertificationResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppCertificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppCertificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetDeveloperAppCertificationResponseDataFromJSON(json['data']),
  };
}

export function GetDeveloperAppCertificationResponseToJSON(value?: GetDeveloperAppCertificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeveloperAppCertificationResponseDataToJSON(value.data),
  };
}

