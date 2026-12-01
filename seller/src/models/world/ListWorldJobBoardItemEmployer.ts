import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStaffReputationResponseDataScore,
  GetWorldStaffReputationResponseDataScoreFromJSON,
  GetWorldStaffReputationResponseDataScoreFromJSONTyped,
  GetWorldStaffReputationResponseDataScoreToJSON,
} from './GetWorldStaffReputationResponseDataScore.ts';

export interface ListWorldJobBoardItemEmployer {
  name: string;
  score: GetWorldStaffReputationResponseDataScore;
}

export function ListWorldJobBoardItemEmployerFromJSON(json: any): ListWorldJobBoardItemEmployer {
  return ListWorldJobBoardItemEmployerFromJSONTyped(json, false);
}

export function ListWorldJobBoardItemEmployerFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldJobBoardItemEmployer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'score': GetWorldStaffReputationResponseDataScoreFromJSON(json['score']),
  };
}

export function ListWorldJobBoardItemEmployerToJSON(value?: ListWorldJobBoardItemEmployer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'score': GetWorldStaffReputationResponseDataScoreToJSON(value.score),
  };
}

