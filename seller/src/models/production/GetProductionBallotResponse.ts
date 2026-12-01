import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionBallotResponseBallot,
  GetProductionBallotResponseBallotFromJSON,
  GetProductionBallotResponseBallotFromJSONTyped,
  GetProductionBallotResponseBallotToJSON,
} from './GetProductionBallotResponseBallot.ts';

export interface GetProductionBallotResponse {
  ballot: Array<GetProductionBallotResponseBallot>;
  canVote: boolean;
}

export function GetProductionBallotResponseFromJSON(json: any): GetProductionBallotResponse {
  return GetProductionBallotResponseFromJSONTyped(json, false);
}

export function GetProductionBallotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionBallotResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ballot': ((json['ballot'] as Array<any>).map(GetProductionBallotResponseBallotFromJSON)),
    'canVote': json['canVote'],
  };
}

export function GetProductionBallotResponseToJSON(value?: GetProductionBallotResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ballot': ((value.ballot as Array<any>).map(GetProductionBallotResponseBallotToJSON)),
    'canVote': value.canVote,
  };
}

