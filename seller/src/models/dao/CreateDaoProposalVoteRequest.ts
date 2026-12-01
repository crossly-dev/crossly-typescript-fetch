import { exists, mapValues } from '../../runtime.ts';
export interface CreateDaoProposalVoteRequest {
  subjectId: string;
  choice: CreateDaoProposalVoteRequestChoiceEnum;
  reason?: string;
}

export enum CreateDaoProposalVoteRequestChoiceEnum {
  For = 'for',
  Against = 'against',
  Abstain = 'abstain'
}

export function CreateDaoProposalVoteRequestFromJSON(json: any): CreateDaoProposalVoteRequest {
  return CreateDaoProposalVoteRequestFromJSONTyped(json, false);
}

export function CreateDaoProposalVoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDaoProposalVoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'choice': json['choice'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateDaoProposalVoteRequestToJSON(value?: CreateDaoProposalVoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'choice': value.choice,
    'reason': value.reason,
  };
}

