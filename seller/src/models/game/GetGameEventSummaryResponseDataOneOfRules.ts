import { exists, mapValues } from '../../runtime.ts';
export interface GetGameEventSummaryResponseDataOneOfRules {
  days: number;
  timeLimitMinutes?: number | null;
  hints: boolean;
  winners: number;
  ordered: boolean;
}

export function GetGameEventSummaryResponseDataOneOfRulesFromJSON(json: any): GetGameEventSummaryResponseDataOneOfRules {
  return GetGameEventSummaryResponseDataOneOfRulesFromJSONTyped(json, false);
}

export function GetGameEventSummaryResponseDataOneOfRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponseDataOneOfRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'timeLimitMinutes': !exists(json, 'timeLimitMinutes') ? undefined : json['timeLimitMinutes'],
    'hints': json['hints'],
    'winners': json['winners'],
    'ordered': json['ordered'],
  };
}

export function GetGameEventSummaryResponseDataOneOfRulesToJSON(value?: GetGameEventSummaryResponseDataOneOfRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'timeLimitMinutes': value.timeLimitMinutes,
    'hints': value.hints,
    'winners': value.winners,
    'ordered': value.ordered,
  };
}

