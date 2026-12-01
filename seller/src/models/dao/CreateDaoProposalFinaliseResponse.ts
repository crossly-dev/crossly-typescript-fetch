import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDaoProposalFinaliseResponseData,
  CreateDaoProposalFinaliseResponseDataFromJSON,
  CreateDaoProposalFinaliseResponseDataFromJSONTyped,
  CreateDaoProposalFinaliseResponseDataToJSON,
} from './CreateDaoProposalFinaliseResponseData.ts';

export interface CreateDaoProposalFinaliseResponse {
  data: CreateDaoProposalFinaliseResponseData;
}

export function CreateDaoProposalFinaliseResponseFromJSON(json: any): CreateDaoProposalFinaliseResponse {
  return CreateDaoProposalFinaliseResponseFromJSONTyped(json, false);
}

export function CreateDaoProposalFinaliseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalFinaliseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDaoProposalFinaliseResponseDataFromJSON(json['data']),
  };
}

export function CreateDaoProposalFinaliseResponseToJSON(value?: CreateDaoProposalFinaliseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDaoProposalFinaliseResponseDataToJSON(value.data),
  };
}

