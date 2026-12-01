import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceAlertSettingResponseDataRules {
  kind: GetWorldExperienceAlertSettingResponseDataRulesKindEnum;
  enabled: boolean;
  threshold: number;
  inbox: boolean;
  webhook: boolean;
}

export enum GetWorldExperienceAlertSettingResponseDataRulesKindEnum {
  CrashSpike = 'crash_spike',
  ScriptErrorSpike = 'script_error_spike',
  RetentionDrop = 'retention_drop',
  RevenueDrop = 'revenue_drop',
  RevenueSpike = 'revenue_spike',
  EconomyInflation = 'economy_inflation',
  ExperimentGuardrail = 'experiment_guardrail'
}

export function GetWorldExperienceAlertSettingResponseDataRulesFromJSON(json: any): GetWorldExperienceAlertSettingResponseDataRules {
  return GetWorldExperienceAlertSettingResponseDataRulesFromJSONTyped(json, false);
}

export function GetWorldExperienceAlertSettingResponseDataRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAlertSettingResponseDataRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'enabled': json['enabled'],
    'threshold': json['threshold'],
    'inbox': json['inbox'],
    'webhook': json['webhook'],
  };
}

export function GetWorldExperienceAlertSettingResponseDataRulesToJSON(value?: GetWorldExperienceAlertSettingResponseDataRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'enabled': value.enabled,
    'threshold': value.threshold,
    'inbox': value.inbox,
    'webhook': value.webhook,
  };
}

