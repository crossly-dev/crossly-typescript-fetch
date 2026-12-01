import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDaoProposalOpenResponseData,
  CreateDaoProposalOpenResponseDataFromJSON,
  CreateDaoProposalOpenResponseDataFromJSONTyped,
  CreateDaoProposalOpenResponseDataToJSON,
} from './CreateDaoProposalOpenResponseData.ts';

export interface CreateDaoProposalOpenResponse {
  data: CreateDaoProposalOpenResponseData;
}

export function CreateDaoProposalOpenResponseFromJSON(json: any): CreateDaoProposalOpenResponse {
  return CreateDaoProposalOpenResponseFromJSONTyped(json, false);
}

export function CreateDaoProposalOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalOpenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDaoProposalOpenResponseDataFromJSON(json['data']),
  };
}

export function CreateDaoProposalOpenResponseToJSON(value?: CreateDaoProposalOpenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDaoProposalOpenResponseDataToJSON(value.data),
  };
}

