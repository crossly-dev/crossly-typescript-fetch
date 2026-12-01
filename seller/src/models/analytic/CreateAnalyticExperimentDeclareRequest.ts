import { exists, mapValues } from '../../runtime.ts';
export interface CreateAnalyticExperimentDeclareRequest {
  winnerArmId: string | null;
  conclusion: CreateAnalyticExperimentDeclareRequestConclusionEnum;
}

export enum CreateAnalyticExperimentDeclareRequestConclusionEnum {
  Winner = 'winner',
  NoDifference = 'no_difference',
  Inconclusive = 'inconclusive'
}

export function CreateAnalyticExperimentDeclareRequestFromJSON(json: any): CreateAnalyticExperimentDeclareRequest {
  return CreateAnalyticExperimentDeclareRequestFromJSONTyped(json, false);
}

export function CreateAnalyticExperimentDeclareRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticExperimentDeclareRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'winnerArmId': json['winnerArmId'],
    'conclusion': json['conclusion'],
  };
}

export function CreateAnalyticExperimentDeclareRequestToJSON(value?: CreateAnalyticExperimentDeclareRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'winnerArmId': value.winnerArmId,
    'conclusion': value.conclusion,
  };
}

