import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppReviewResponseData,
  GetDeveloperAppReviewResponseDataFromJSON,
  GetDeveloperAppReviewResponseDataFromJSONTyped,
  GetDeveloperAppReviewResponseDataToJSON,
} from './GetDeveloperAppReviewResponseData.ts';

export interface GetDeveloperAppReviewResponse {
  data: GetDeveloperAppReviewResponseData;
}

export function GetDeveloperAppReviewResponseFromJSON(json: any): GetDeveloperAppReviewResponse {
  return GetDeveloperAppReviewResponseFromJSONTyped(json, false);
}

export function GetDeveloperAppReviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppReviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDeveloperAppReviewResponseDataFromJSON(json['data']),
  };
}

export function GetDeveloperAppReviewResponseToJSON(value?: GetDeveloperAppReviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDeveloperAppReviewResponseDataToJSON(value.data),
  };
}

