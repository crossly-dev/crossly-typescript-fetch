import { exists, mapValues } from '../../runtime.ts';
export interface GetProductionBallotResponseBallot {
  candidateId: string;
  name: string;
  imageUrl?: string | null;
  status: string;
  votes: number;
  /**
   * Whether the viewer backs it (false when signed out).
   */
  mine: boolean;
}

export function GetProductionBallotResponseBallotFromJSON(json: any): GetProductionBallotResponseBallot {
  return GetProductionBallotResponseBallotFromJSONTyped(json, false);
}

export function GetProductionBallotResponseBallotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionBallotResponseBallot {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'candidateId': json['candidateId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'status': json['status'],
    'votes': json['votes'],
    'mine': json['mine'],
  };
}

export function GetProductionBallotResponseBallotToJSON(value?: GetProductionBallotResponseBallot | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'candidateId': value.candidateId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'status': value.status,
    'votes': value.votes,
    'mine': value.mine,
  };
}

