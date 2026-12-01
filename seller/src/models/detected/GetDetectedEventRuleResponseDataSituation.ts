import { exists, mapValues } from '../../runtime.ts';
import {
  GetDetectedEventRuleResponseDataSituationChoices,
  GetDetectedEventRuleResponseDataSituationChoicesFromJSON,
  GetDetectedEventRuleResponseDataSituationChoicesFromJSONTyped,
  GetDetectedEventRuleResponseDataSituationChoicesToJSON,
} from './GetDetectedEventRuleResponseDataSituationChoices.ts';

/**
 * The situation the rule decides (its default key, else the first one it covers); null for none.
 */
export interface GetDetectedEventRuleResponseDataSituation {
  key: string;
  topic: string;
  topicLabel: string;
  title: string;
  common: boolean;
  readOnly: boolean;
  why?: string | null;
  ruleRef: string;
  choices: Array<GetDetectedEventRuleResponseDataSituationChoices>;
}

export function GetDetectedEventRuleResponseDataSituationFromJSON(json: any): GetDetectedEventRuleResponseDataSituation {
  return GetDetectedEventRuleResponseDataSituationFromJSONTyped(json, false);
}

export function GetDetectedEventRuleResponseDataSituationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventRuleResponseDataSituation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'topic': json['topic'],
    'topicLabel': json['topicLabel'],
    'title': json['title'],
    'common': json['common'],
    'readOnly': json['readOnly'],
    'why': !exists(json, 'why') ? undefined : json['why'],
    'ruleRef': json['ruleRef'],
    'choices': ((json['choices'] as Array<any>).map(GetDetectedEventRuleResponseDataSituationChoicesFromJSON)),
  };
}

export function GetDetectedEventRuleResponseDataSituationToJSON(value?: GetDetectedEventRuleResponseDataSituation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'topic': value.topic,
    'topicLabel': value.topicLabel,
    'title': value.title,
    'common': value.common,
    'readOnly': value.readOnly,
    'why': value.why,
    'ruleRef': value.ruleRef,
    'choices': ((value.choices as Array<any>).map(GetDetectedEventRuleResponseDataSituationChoicesToJSON)),
  };
}

