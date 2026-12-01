import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDaoProposalVetoResponseData,
  CreateDaoProposalVetoResponseDataFromJSON,
  CreateDaoProposalVetoResponseDataFromJSONTyped,
  CreateDaoProposalVetoResponseDataToJSON,
} from './CreateDaoProposalVetoResponseData.ts';

export interface CreateDaoProposalVetoResponse {
  data: CreateDaoProposalVetoResponseData;
}

export function CreateDaoProposalVetoResponseFromJSON(json: any): CreateDaoProposalVetoResponse {
  return CreateDaoProposalVetoResponseFromJSONTyped(json, false);
}

export function CreateDaoProposalVetoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVetoResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDaoProposalVetoResponseDataFromJSON(json['data']),
  };
}

export function CreateDaoProposalVetoResponseToJSON(value?: CreateDaoProposalVetoResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDaoProposalVetoResponseDataToJSON(value.data),
  };
}

