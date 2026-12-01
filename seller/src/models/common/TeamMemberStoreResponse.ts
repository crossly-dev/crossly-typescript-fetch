import { exists, mapValues } from '../../runtime.ts';
import {
  TeamMemberStoreResponseData,
  TeamMemberStoreResponseDataFromJSON,
  TeamMemberStoreResponseDataFromJSONTyped,
  TeamMemberStoreResponseDataToJSON,
} from './TeamMemberStoreResponseData.ts';

export interface TeamMemberStoreResponse {
  data: TeamMemberStoreResponseData;
}

export function TeamMemberStoreResponseFromJSON(json: any): TeamMemberStoreResponse {
  return TeamMemberStoreResponseFromJSONTyped(json, false);
}

export function TeamMemberStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TeamMemberStoreResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': TeamMemberStoreResponseDataFromJSON(json['data']),
  };
}

export function TeamMemberStoreResponseToJSON(value?: TeamMemberStoreResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': TeamMemberStoreResponseDataToJSON(value.data),
  };
}

