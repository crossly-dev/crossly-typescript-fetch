import { exists, mapValues } from '../../runtime.ts';
import {
  ListDetectedEventSituationsItemChoices,
  ListDetectedEventSituationsItemChoicesFromJSON,
  ListDetectedEventSituationsItemChoicesFromJSONTyped,
  ListDetectedEventSituationsItemChoicesToJSON,
} from './ListDetectedEventSituationsItemChoices.ts';

export interface ListDetectedEventSituationsItem {
  key: string;
  topic: string;
  topicLabel: string;
  title: string;
  common: boolean;
  readOnly: boolean;
  why?: string | null;
  ruleRef: string;
  choices: Array<ListDetectedEventSituationsItemChoices>;
}

export function ListDetectedEventSituationsItemFromJSON(json: any): ListDetectedEventSituationsItem {
  return ListDetectedEventSituationsItemFromJSONTyped(json, false);
}

export function ListDetectedEventSituationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventSituationsItem {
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
    'choices': ((json['choices'] as Array<any>).map(ListDetectedEventSituationsItemChoicesFromJSON)),
  };
}

export function ListDetectedEventSituationsItemToJSON(value?: ListDetectedEventSituationsItem | null): any {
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
    'choices': ((value.choices as Array<any>).map(ListDetectedEventSituationsItemChoicesToJSON)),
  };
}

