import { exists, mapValues } from '../../runtime.ts';
export interface CreateDaoProposalVoteResponseData {
  weight: string;
  changed: boolean;
}

export function CreateDaoProposalVoteResponseDataFromJSON(json: any): CreateDaoProposalVoteResponseData {
  return CreateDaoProposalVoteResponseDataFromJSONTyped(json, false);
}

export function CreateDaoProposalVoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weight': json['weight'],
    'changed': json['changed'],
  };
}

export function CreateDaoProposalVoteResponseDataToJSON(value?: CreateDaoProposalVoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weight': value.weight,
    'changed': value.changed,
  };
}

