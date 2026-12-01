import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppCertificationResponseData,
  GetDeveloperAppCertificationResponseDataFromJSON,
  GetDeveloperAppCertificationResponseDataFromJSONTyped,
  GetDeveloperAppCertificationResponseDataToJSON,
} from './GetDeveloperAppCertificationResponseData.ts';
import {
  GetDeveloperAppReviewResponseDataHistory,
  GetDeveloperAppReviewResponseDataHistoryFromJSON,
  GetDeveloperAppReviewResponseDataHistoryFromJSONTyped,
  GetDeveloperAppReviewResponseDataHistoryToJSON,
} from './GetDeveloperAppReviewResponseDataHistory.ts';
import {
  GetDeveloperAppReviewResponseDataVerification,
  GetDeveloperAppReviewResponseDataVerificationFromJSON,
  GetDeveloperAppReviewResponseDataVerificationFromJSONTyped,
  GetDeveloperAppReviewResponseDataVerificationToJSON,
} from './GetDeveloperAppReviewResponseDataVerification.ts';

export interface GetDeveloperAppReviewResponseData {
  certification?: GetDeveloperAppCertificationResponseData | null;
  verification?: GetDeveloperAppReviewResponseDataVerification | null;
  history: Array<GetDeveloperAppReviewResponseDataHistory>;
}

export function GetDeveloperAppReviewResponseDataFromJSON(json: any): GetDeveloperAppReviewResponseData {
  return GetDeveloperAppReviewResponseDataFromJSONTyped(json, false);
}

export function GetDeveloperAppReviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppReviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'certification': !exists(json, 'certification') ? undefined : GetDeveloperAppCertificationResponseDataFromJSON(json['certification']),
    'verification': !exists(json, 'verification') ? undefined : GetDeveloperAppReviewResponseDataVerificationFromJSON(json['verification']),
    'history': ((json['history'] as Array<any>).map(GetDeveloperAppReviewResponseDataHistoryFromJSON)),
  };
}

export function GetDeveloperAppReviewResponseDataToJSON(value?: GetDeveloperAppReviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'certification': GetDeveloperAppCertificationResponseDataToJSON(value.certification),
    'verification': GetDeveloperAppReviewResponseDataVerificationToJSON(value.verification),
    'history': ((value.history as Array<any>).map(GetDeveloperAppReviewResponseDataHistoryToJSON)),
  };
}

