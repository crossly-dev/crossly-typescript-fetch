import { exists, mapValues } from '../../runtime.ts';
import {
  ListDaoProposalsItem,
  ListDaoProposalsItemFromJSON,
  ListDaoProposalsItemFromJSONTyped,
  ListDaoProposalsItemToJSON,
} from './ListDaoProposalsItem.ts';

export interface CreateDaoProposalResponse {
  data: ListDaoProposalsItem;
}

export function CreateDaoProposalResponseFromJSON(json: any): CreateDaoProposalResponse {
  return CreateDaoProposalResponseFromJSONTyped(json, false);
}

export function CreateDaoProposalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListDaoProposalsItemFromJSON(json['data']),
  };
}

export function CreateDaoProposalResponseToJSON(value?: CreateDaoProposalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListDaoProposalsItemToJSON(value.data),
  };
}

