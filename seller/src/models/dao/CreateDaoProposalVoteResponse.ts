import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDaoProposalVoteResponseData,
  CreateDaoProposalVoteResponseDataFromJSON,
  CreateDaoProposalVoteResponseDataFromJSONTyped,
  CreateDaoProposalVoteResponseDataToJSON,
} from './CreateDaoProposalVoteResponseData.ts';

export interface CreateDaoProposalVoteResponse {
  data: CreateDaoProposalVoteResponseData;
}

export function CreateDaoProposalVoteResponseFromJSON(json: any): CreateDaoProposalVoteResponse {
  return CreateDaoProposalVoteResponseFromJSONTyped(json, false);
}

export function CreateDaoProposalVoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDaoProposalVoteResponseDataFromJSON(json['data']),
  };
}

export function CreateDaoProposalVoteResponseToJSON(value?: CreateDaoProposalVoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDaoProposalVoteResponseDataToJSON(value.data),
  };
}

