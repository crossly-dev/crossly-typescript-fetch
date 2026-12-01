import { exists, mapValues } from '../../runtime.ts';
export interface AnalyticExperimentResponseDataPrimary {
  metric: string;
  a: { [key: string]: any; };
  b: { [key: string]: any; };
  lift?: number | null;
  ci95?: Array<number> | null;
  pValue?: number | null;
  verdict: AnalyticExperimentResponseDataPrimaryVerdictEnum;
  reason?: string | null;
  observational: boolean;
}

export enum AnalyticExperimentResponseDataPrimaryVerdictEnum {
  Insufficient = 'insufficient',
  BBetter = 'b_better',
  ABetter = 'a_better',
  NoDifference = 'no_difference',
  LeadingB = 'leading_b',
  LeadingA = 'leading_a'
}

export function AnalyticExperimentResponseDataPrimaryFromJSON(json: any): AnalyticExperimentResponseDataPrimary {
  return AnalyticExperimentResponseDataPrimaryFromJSONTyped(json, false);
}

export function AnalyticExperimentResponseDataPrimaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataPrimary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'metric': json['metric'],
    'a': json['a'],
    'b': json['b'],
    'lift': !exists(json, 'lift') ? undefined : json['lift'],
    'ci95': !exists(json, 'ci95') ? undefined : json['ci95'],
    'pValue': !exists(json, 'pValue') ? undefined : json['pValue'],
    'verdict': json['verdict'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'observational': json['observational'],
  };
}

export function AnalyticExperimentResponseDataPrimaryToJSON(value?: AnalyticExperimentResponseDataPrimary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'metric': value.metric,
    'a': value.a,
    'b': value.b,
    'lift': value.lift,
    'ci95': value.ci95,
    'pValue': value.pValue,
    'verdict': value.verdict,
    'reason': value.reason,
    'observational': value.observational,
  };
}

