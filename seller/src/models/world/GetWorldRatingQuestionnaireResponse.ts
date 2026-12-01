import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldRatingQuestionnaireResponseData,
  GetWorldRatingQuestionnaireResponseDataFromJSON,
  GetWorldRatingQuestionnaireResponseDataFromJSONTyped,
  GetWorldRatingQuestionnaireResponseDataToJSON,
} from './GetWorldRatingQuestionnaireResponseData.ts';

export interface GetWorldRatingQuestionnaireResponse {
  data: GetWorldRatingQuestionnaireResponseData;
}

export function GetWorldRatingQuestionnaireResponseFromJSON(json: any): GetWorldRatingQuestionnaireResponse {
  return GetWorldRatingQuestionnaireResponseFromJSONTyped(json, false);
}

export function GetWorldRatingQuestionnaireResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRatingQuestionnaireResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldRatingQuestionnaireResponseDataFromJSON(json['data']),
  };
}

export function GetWorldRatingQuestionnaireResponseToJSON(value?: GetWorldRatingQuestionnaireResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldRatingQuestionnaireResponseDataToJSON(value.data),
  };
}

