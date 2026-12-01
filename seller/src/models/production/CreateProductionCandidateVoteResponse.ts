import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionCandidateVoteResponse {
  votes: number;
  mine: boolean;
}

export function CreateProductionCandidateVoteResponseFromJSON(json: any): CreateProductionCandidateVoteResponse {
  return CreateProductionCandidateVoteResponseFromJSONTyped(json, false);
}

export function CreateProductionCandidateVoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateVoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'votes': json['votes'],
    'mine': json['mine'],
  };
}

export function CreateProductionCandidateVoteResponseToJSON(value?: CreateProductionCandidateVoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'votes': value.votes,
    'mine': value.mine,
  };
}

