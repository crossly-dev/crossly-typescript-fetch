import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioProblemResponseData,
  GetWorldExperiencePlaceStudioProblemResponseDataFromJSON,
  GetWorldExperiencePlaceStudioProblemResponseDataFromJSONTyped,
  GetWorldExperiencePlaceStudioProblemResponseDataToJSON,
} from './GetWorldExperiencePlaceStudioProblemResponseData.ts';

export interface GetWorldExperiencePlaceStudioProblemResponse {
  data: GetWorldExperiencePlaceStudioProblemResponseData;
}

export function GetWorldExperiencePlaceStudioProblemResponseFromJSON(json: any): GetWorldExperiencePlaceStudioProblemResponse {
  return GetWorldExperiencePlaceStudioProblemResponseFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioProblemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioProblemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioProblemResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperiencePlaceStudioProblemResponseToJSON(value?: GetWorldExperiencePlaceStudioProblemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperiencePlaceStudioProblemResponseDataToJSON(value.data),
  };
}

