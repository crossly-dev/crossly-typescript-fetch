import { exists, mapValues } from '../../runtime.ts';
export interface GetDaoSubjectParticipationResponseDataVotes {
  proposalId: string;
  title: string;
  status: string;
  choice: GetDaoSubjectParticipationResponseDataVotesChoiceEnum;
  weight: string;
  votedAt: string;
}

export enum GetDaoSubjectParticipationResponseDataVotesChoiceEnum {
  For = 'for',
  Against = 'against',
  Abstain = 'abstain'
}

export function GetDaoSubjectParticipationResponseDataVotesFromJSON(json: any): GetDaoSubjectParticipationResponseDataVotes {
  return GetDaoSubjectParticipationResponseDataVotesFromJSONTyped(json, false);
}

export function GetDaoSubjectParticipationResponseDataVotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDaoSubjectParticipationResponseDataVotes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proposalId': json['proposalId'],
    'title': json['title'],
    'status': json['status'],
    'choice': json['choice'],
    'weight': json['weight'],
    'votedAt': json['votedAt'],
  };
}

export function GetDaoSubjectParticipationResponseDataVotesToJSON(value?: GetDaoSubjectParticipationResponseDataVotes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proposalId': value.proposalId,
    'title': value.title,
    'status': value.status,
    'choice': value.choice,
    'weight': value.weight,
    'votedAt': value.votedAt,
  };
}

