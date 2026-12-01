import { exists, mapValues } from '../../runtime.ts';
import {
  GetDaoSubjectParticipationResponseData,
  GetDaoSubjectParticipationResponseDataFromJSON,
  GetDaoSubjectParticipationResponseDataFromJSONTyped,
  GetDaoSubjectParticipationResponseDataToJSON,
} from './GetDaoSubjectParticipationResponseData.ts';

export interface GetDaoSubjectParticipationResponse {
  data: GetDaoSubjectParticipationResponseData;
}

export function GetDaoSubjectParticipationResponseFromJSON(json: any): GetDaoSubjectParticipationResponse {
  return GetDaoSubjectParticipationResponseFromJSONTyped(json, false);
}

export function GetDaoSubjectParticipationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDaoSubjectParticipationResponseDataFromJSON(json['data']),
  };
}

export function GetDaoSubjectParticipationResponseToJSON(value?: GetDaoSubjectParticipationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDaoSubjectParticipationResponseDataToJSON(value.data),
  };
}

