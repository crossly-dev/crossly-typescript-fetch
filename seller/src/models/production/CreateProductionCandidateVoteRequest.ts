import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionCandidateVoteRequest {
  support: boolean;
}

export function CreateProductionCandidateVoteRequestFromJSON(json: any): CreateProductionCandidateVoteRequest {
  return CreateProductionCandidateVoteRequestFromJSONTyped(json, false);
}

export function CreateProductionCandidateVoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateVoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'support': json['support'],
  };
}

export function CreateProductionCandidateVoteRequestToJSON(value?: CreateProductionCandidateVoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'support': value.support,
  };
}

