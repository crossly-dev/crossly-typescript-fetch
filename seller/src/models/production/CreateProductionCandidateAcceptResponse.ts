import { exists, mapValues } from '../../runtime.ts';
import {
  CreateProductionCandidateAcceptResponseCandidate,
  CreateProductionCandidateAcceptResponseCandidateFromJSON,
  CreateProductionCandidateAcceptResponseCandidateFromJSONTyped,
  CreateProductionCandidateAcceptResponseCandidateToJSON,
} from './CreateProductionCandidateAcceptResponseCandidate.ts';

export interface CreateProductionCandidateAcceptResponse {
  candidate: CreateProductionCandidateAcceptResponseCandidate;
}

export function CreateProductionCandidateAcceptResponseFromJSON(json: any): CreateProductionCandidateAcceptResponse {
  return CreateProductionCandidateAcceptResponseFromJSONTyped(json, false);
}

export function CreateProductionCandidateAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionCandidateAcceptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'candidate': CreateProductionCandidateAcceptResponseCandidateFromJSON(json['candidate']),
  };
}

export function CreateProductionCandidateAcceptResponseToJSON(value?: CreateProductionCandidateAcceptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'candidate': CreateProductionCandidateAcceptResponseCandidateToJSON(value.candidate),
  };
}

