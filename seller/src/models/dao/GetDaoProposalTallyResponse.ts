import { exists, mapValues } from '../../runtime.ts';
import {
  GetDaoProposalTallyResponseData,
  GetDaoProposalTallyResponseDataFromJSON,
  GetDaoProposalTallyResponseDataFromJSONTyped,
  GetDaoProposalTallyResponseDataToJSON,
} from './GetDaoProposalTallyResponseData.ts';

export interface GetDaoProposalTallyResponse {
  data: GetDaoProposalTallyResponseData;
}

export function GetDaoProposalTallyResponseFromJSON(json: any): GetDaoProposalTallyResponse {
  return GetDaoProposalTallyResponseFromJSONTyped(json, false);
}

export function GetDaoProposalTallyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoProposalTallyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDaoProposalTallyResponseDataFromJSON(json['data']),
  };
}

export function GetDaoProposalTallyResponseToJSON(value?: GetDaoProposalTallyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDaoProposalTallyResponseDataToJSON(value.data),
  };
}

