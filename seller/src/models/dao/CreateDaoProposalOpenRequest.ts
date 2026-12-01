import { exists, mapValues } from '../../runtime.ts';
export interface CreateDaoProposalOpenRequest {
  subjectId: string;
  votingDays?: number;
}

export function CreateDaoProposalOpenRequestFromJSON(json: any): CreateDaoProposalOpenRequest {
  return CreateDaoProposalOpenRequestFromJSONTyped(json, false);
}

export function CreateDaoProposalOpenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalOpenRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'votingDays': !exists(json, 'votingDays') ? undefined : json['votingDays'],
  };
}

export function CreateDaoProposalOpenRequestToJSON(value?: CreateDaoProposalOpenRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'votingDays': value.votingDays,
  };
}

