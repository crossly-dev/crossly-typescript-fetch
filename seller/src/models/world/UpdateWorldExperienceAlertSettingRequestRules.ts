import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceAlertSettingRequestRules {
  kind: UpdateWorldExperienceAlertSettingRequestRulesKindEnum;
  enabled?: boolean;
  threshold?: number;
  inbox?: boolean;
  webhook?: boolean;
}

export enum UpdateWorldExperienceAlertSettingRequestRulesKindEnum {
  CrashSpike = 'crash_spike',
  ScriptErrorSpike = 'script_error_spike',
  RetentionDrop = 'retention_drop',
  RevenueDrop = 'revenue_drop',
  RevenueSpike = 'revenue_spike',
  EconomyInflation = 'economy_inflation',
  ExperimentGuardrail = 'experiment_guardrail'
}

export function UpdateWorldExperienceAlertSettingRequestRulesFromJSON(json: any): UpdateWorldExperienceAlertSettingRequestRules {
  return UpdateWorldExperienceAlertSettingRequestRulesFromJSONTyped(json, false);
}

export function UpdateWorldExperienceAlertSettingRequestRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceAlertSettingRequestRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'threshold': !exists(json, 'threshold') ? undefined : json['threshold'],
    'inbox': !exists(json, 'inbox') ? undefined : json['inbox'],
    'webhook': !exists(json, 'webhook') ? undefined : json['webhook'],
  };
}

export function UpdateWorldExperienceAlertSettingRequestRulesToJSON(value?: UpdateWorldExperienceAlertSettingRequestRules | null): any {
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

