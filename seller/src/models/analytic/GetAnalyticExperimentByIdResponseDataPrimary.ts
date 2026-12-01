import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticExperimentByIdResponseDataPrimaryA,
  GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON,
  GetAnalyticExperimentByIdResponseDataPrimaryAFromJSONTyped,
  GetAnalyticExperimentByIdResponseDataPrimaryAToJSON,
} from './GetAnalyticExperimentByIdResponseDataPrimaryA.ts';

export interface GetAnalyticExperimentByIdResponseDataPrimary {
  metric: string;
  a: GetAnalyticExperimentByIdResponseDataPrimaryA;
  b: GetAnalyticExperimentByIdResponseDataPrimaryA;
  lift?: number | null;
  ci95?: Array<number> | null;
  pValue?: number | null;
  verdict: GetAnalyticExperimentByIdResponseDataPrimaryVerdictEnum;
  reason?: string | null;
  observational: boolean;
}

export enum GetAnalyticExperimentByIdResponseDataPrimaryVerdictEnum {
  Insufficient = 'insufficient',
  BBetter = 'b_better',
  ABetter = 'a_better',
  NoDifference = 'no_difference',
  LeadingB = 'leading_b',
  LeadingA = 'leading_a'
}

export function GetAnalyticExperimentByIdResponseDataPrimaryFromJSON(json: any): GetAnalyticExperimentByIdResponseDataPrimary {
  return GetAnalyticExperimentByIdResponseDataPrimaryFromJSONTyped(json, false);
}

export function GetAnalyticExperimentByIdResponseDataPrimaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataPrimary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'a': GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON(json['a']),
    'b': GetAnalyticExperimentByIdResponseDataPrimaryAFromJSON(json['b']),
    'lift': !exists(json, 'lift') ? undefined : json['lift'],
    'ci95': !exists(json, 'ci95') ? undefined : json['ci95'],
    'pValue': !exists(json, 'pValue') ? undefined : json['pValue'],
    'verdict': json['verdict'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'observational': json['observational'],
  };
}

export function GetAnalyticExperimentByIdResponseDataPrimaryToJSON(value?: GetAnalyticExperimentByIdResponseDataPrimary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'a': GetAnalyticExperimentByIdResponseDataPrimaryAToJSON(value.a),
    'b': GetAnalyticExperimentByIdResponseDataPrimaryAToJSON(value.b),
    'lift': value.lift,
    'ci95': value.ci95,
    'pValue': value.pValue,
    'verdict': value.verdict,
    'reason': value.reason,
    'observational': value.observational,
  };
}

