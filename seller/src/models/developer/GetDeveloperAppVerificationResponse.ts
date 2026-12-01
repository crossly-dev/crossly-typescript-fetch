import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppReviewResponseDataVerification,
  GetDeveloperAppReviewResponseDataVerificationFromJSON,
  GetDeveloperAppReviewResponseDataVerificationFromJSONTyped,
  GetDeveloperAppReviewResponseDataVerificationToJSON,
} from './GetDeveloperAppReviewResponseDataVerification.ts';

export interface GetDeveloperAppVerificationResponse {
  data?: GetDeveloperAppReviewResponseDataVerification | null;
}

export function GetDeveloperAppVerificationResponseFromJSON(json: any): GetDeveloperAppVerificationResponse {
  return GetDeveloperAppVerificationResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppVerificationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppVerificationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetDeveloperAppReviewResponseDataVerificationFromJSON(json['data']),
  };
}

export function GetDeveloperAppVerificationResponseToJSON(value?: GetDeveloperAppVerificationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeveloperAppReviewResponseDataVerificationToJSON(value.data),
  };
}

