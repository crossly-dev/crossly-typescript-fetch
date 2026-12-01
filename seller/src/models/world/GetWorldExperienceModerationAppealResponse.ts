import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceModerationAppealResponseData,
  GetWorldExperienceModerationAppealResponseDataFromJSON,
  GetWorldExperienceModerationAppealResponseDataFromJSONTyped,
  GetWorldExperienceModerationAppealResponseDataToJSON,
} from './GetWorldExperienceModerationAppealResponseData.ts';

export interface GetWorldExperienceModerationAppealResponse {
  data: GetWorldExperienceModerationAppealResponseData;
}

export function GetWorldExperienceModerationAppealResponseFromJSON(json: any): GetWorldExperienceModerationAppealResponse {
  return GetWorldExperienceModerationAppealResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationAppealResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceModerationAppealResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceModerationAppealResponseToJSON(value?: GetWorldExperienceModerationAppealResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceModerationAppealResponseDataToJSON(value.data),
  };
}

