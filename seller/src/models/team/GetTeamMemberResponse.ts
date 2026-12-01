import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamMemberResponseData,
  GetTeamMemberResponseDataFromJSON,
  GetTeamMemberResponseDataFromJSONTyped,
  GetTeamMemberResponseDataToJSON,
} from './GetTeamMemberResponseData.ts';

export interface GetTeamMemberResponse {
  data: GetTeamMemberResponseData;
}

export function GetTeamMemberResponseFromJSON(json: any): GetTeamMemberResponse {
  return GetTeamMemberResponseFromJSONTyped(json, false);
}

export function GetTeamMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTeamMemberResponseDataFromJSON(json['data']),
  };
}

export function GetTeamMemberResponseToJSON(value?: GetTeamMemberResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTeamMemberResponseDataToJSON(value.data),
  };
}

