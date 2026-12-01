import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation {
  kind: GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationKindEnum;
  severity: GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationSeverityEnum;
  message: string;
  data: { [key: string]: any; };
}

export enum GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationKindEnum {
  CrashSpike = 'crash_spike',
  ScriptErrorSpike = 'script_error_spike',
  RetentionDrop = 'retention_drop',
  RevenueDrop = 'revenue_drop',
  RevenueSpike = 'revenue_spike',
  EconomyInflation = 'economy_inflation',
  ExperimentGuardrail = 'experiment_guardrail'
}/**
*/
export enum GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationSeverityEnum {
  Warning = 'warning',
  Critical = 'critical'
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation {
  return GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationFromJSONTyped(json, false);
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'severity': json['severity'],
    'message': json['message'],
    'data': json['data'],
  };
}

export function GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflationToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf5CurrenciesInflation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'severity': value.severity,
    'message': value.message,
    'data': value.data,
  };
}

