import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteFundingMemberResponseData,
  DeleteFundingMemberResponseDataFromJSON,
  DeleteFundingMemberResponseDataFromJSONTyped,
  DeleteFundingMemberResponseDataToJSON,
} from './DeleteFundingMemberResponseData.ts';

export interface DeleteFundingMemberResponse {
  data: DeleteFundingMemberResponseData;
}

export function DeleteFundingMemberResponseFromJSON(json: any): DeleteFundingMemberResponse {
  return DeleteFundingMemberResponseFromJSONTyped(json, false);
}

export function DeleteFundingMemberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteFundingMemberResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteFundingMemberResponseDataFromJSON(json['data']),
  };
}

export function DeleteFundingMemberResponseToJSON(value?: DeleteFundingMemberResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteFundingMemberResponseDataToJSON(value.data),
  };
}

