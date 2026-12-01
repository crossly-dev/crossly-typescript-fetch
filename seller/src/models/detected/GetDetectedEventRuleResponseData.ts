import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleResponseData,
  CreateDetectedEventRuleResponseDataFromJSON,
  CreateDetectedEventRuleResponseDataFromJSONTyped,
  CreateDetectedEventRuleResponseDataToJSON,
} from './CreateDetectedEventRuleResponseData.ts';
import {
  GetDetectedEventRuleResponseDataSituation,
  GetDetectedEventRuleResponseDataSituationFromJSON,
  GetDetectedEventRuleResponseDataSituationFromJSONTyped,
  GetDetectedEventRuleResponseDataSituationToJSON,
} from './GetDetectedEventRuleResponseDataSituation.ts';

export interface GetDetectedEventRuleResponseData {
  rule: CreateDetectedEventRuleResponseData;
  ref: string;
  situation?: GetDetectedEventRuleResponseDataSituation | null;
  /**
   * The choice card the rule's body is, 'custom' when none (or the rule has no situation).
   */
  choice: string;
}

export function GetDetectedEventRuleResponseDataFromJSON(json: any): GetDetectedEventRuleResponseData {
  return GetDetectedEventRuleResponseDataFromJSONTyped(json, false);
}

export function GetDetectedEventRuleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventRuleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rule': CreateDetectedEventRuleResponseDataFromJSON(json['rule']),
    'ref': json['ref'],
    'situation': !exists(json, 'situation') ? undefined : GetDetectedEventRuleResponseDataSituationFromJSON(json['situation']),
    'choice': json['choice'],
  };
}

export function GetDetectedEventRuleResponseDataToJSON(value?: GetDetectedEventRuleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rule': CreateDetectedEventRuleResponseDataToJSON(value.rule),
    'ref': value.ref,
    'situation': GetDetectedEventRuleResponseDataSituationToJSON(value.situation),
    'choice': value.choice,
  };
}

