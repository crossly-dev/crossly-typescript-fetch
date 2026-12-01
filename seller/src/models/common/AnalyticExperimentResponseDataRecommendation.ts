import { exists, mapValues } from '../../runtime.ts';
export interface AnalyticExperimentResponseDataRecommendation {
  action: AnalyticExperimentResponseDataRecommendationActionEnum;
  text: string;
}

export enum AnalyticExperimentResponseDataRecommendationActionEnum {
  KeepRunning = 'keep_running',
  DeclareWinner = 'declare_winner',
  StopNoDifference = 'stop_no_difference',
  Extend = 'extend'
}

export function AnalyticExperimentResponseDataRecommendationFromJSON(json: any): AnalyticExperimentResponseDataRecommendation {
  return AnalyticExperimentResponseDataRecommendationFromJSONTyped(json, false);
}

export function AnalyticExperimentResponseDataRecommendationFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataRecommendation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'text': json['text'],
  };
}

export function AnalyticExperimentResponseDataRecommendationToJSON(value?: AnalyticExperimentResponseDataRecommendation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'text': value.text,
  };
}

