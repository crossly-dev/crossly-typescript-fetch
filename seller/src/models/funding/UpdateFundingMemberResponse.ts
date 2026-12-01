import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteFundingMemberResponseDataMembers,
  DeleteFundingMemberResponseDataMembersFromJSON,
  DeleteFundingMemberResponseDataMembersFromJSONTyped,
  DeleteFundingMemberResponseDataMembersToJSON,
} from './DeleteFundingMemberResponseDataMembers.ts';

export interface UpdateFundingMemberResponse {
  data: DeleteFundingMemberResponseDataMembers;
}

export function UpdateFundingMemberResponseFromJSON(json: any): UpdateFundingMemberResponse {
  return UpdateFundingMemberResponseFromJSONTyped(json, false);
}

export function UpdateFundingMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingMemberResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteFundingMemberResponseDataMembersFromJSON(json['data']),
  };
}

export function UpdateFundingMemberResponseToJSON(value?: UpdateFundingMemberResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteFundingMemberResponseDataMembersToJSON(value.data),
  };
}

