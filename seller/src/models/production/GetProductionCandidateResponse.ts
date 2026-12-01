import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionCandidateResponseCandidates,
  GetProductionCandidateResponseCandidatesFromJSON,
  GetProductionCandidateResponseCandidatesFromJSONTyped,
  GetProductionCandidateResponseCandidatesToJSON,
} from './GetProductionCandidateResponseCandidates.ts';

export interface GetProductionCandidateResponse {
  candidates: Array<GetProductionCandidateResponseCandidates>;
}

export function GetProductionCandidateResponseFromJSON(json: any): GetProductionCandidateResponse {
  return GetProductionCandidateResponseFromJSONTyped(json, false);
}

export function GetProductionCandidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionCandidateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'candidates': ((json['candidates'] as Array<any>).map(GetProductionCandidateResponseCandidatesFromJSON)),
  };
}

export function GetProductionCandidateResponseToJSON(value?: GetProductionCandidateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'candidates': ((value.candidates as Array<any>).map(GetProductionCandidateResponseCandidatesToJSON)),
  };
}

