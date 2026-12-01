import { exists, mapValues } from '../../runtime.ts';
import {
  GetTeamMemberGovernanceResponseData,
  GetTeamMemberGovernanceResponseDataFromJSON,
  GetTeamMemberGovernanceResponseDataFromJSONTyped,
  GetTeamMemberGovernanceResponseDataToJSON,
} from './GetTeamMemberGovernanceResponseData.ts';

export interface GetTeamMemberGovernanceResponse {
  data: GetTeamMemberGovernanceResponseData;
}

export function GetTeamMemberGovernanceResponseFromJSON(json: any): GetTeamMemberGovernanceResponse {
  return GetTeamMemberGovernanceResponseFromJSONTyped(json, false);
}

export function GetTeamMemberGovernanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTeamMemberGovernanceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetTeamMemberGovernanceResponseDataFromJSON(json['data']),
  };
}

export function GetTeamMemberGovernanceResponseToJSON(value?: GetTeamMemberGovernanceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetTeamMemberGovernanceResponseDataToJSON(value.data),
  };
}

