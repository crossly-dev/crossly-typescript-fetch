import { exists, mapValues } from '../../runtime.ts';
export interface GetDetectedEventOverviewResponseDataSituations {
  key: string;
  topic: GetDetectedEventOverviewResponseDataSituationsTopicEnum;
  title: string;
  /**
   * A headline row of its Overview card.
   */
  common: boolean;
  readOnly: boolean;
  /**
   * What happens, in words (the deciding rule's actions).
   */
  sentence: string;
  /**
   * The rule page this row opens (stored id, or default.<key>).
   */
  ruleRef: string;
  /**
   * The deciding rule is not the shipped default (a seller rule, or an edited copy).
   */
  changed: boolean;
  /**
   * Narrower rules (one marketplace / account / app / tag / item) that decide this situation there.
   */
  overrides: Array<{ [key: string]: any; }>;
}

export enum GetDetectedEventOverviewResponseDataSituationsTopicEnum {
  Sales = 'sales',
  Listings = 'listings',
  Orders = 'orders',
  Account = 'account',
  Buyers = 'buyers'
}

export function GetDetectedEventOverviewResponseDataSituationsFromJSON(json: any): GetDetectedEventOverviewResponseDataSituations {
  return GetDetectedEventOverviewResponseDataSituationsFromJSONTyped(json, false);
}

export function GetDetectedEventOverviewResponseDataSituationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventOverviewResponseDataSituations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'topic': json['topic'],
    'title': json['title'],
    'common': json['common'],
    'readOnly': json['readOnly'],
    'sentence': json['sentence'],
    'ruleRef': json['ruleRef'],
    'changed': json['changed'],
    'overrides': json['overrides'],
  };
}

export function GetDetectedEventOverviewResponseDataSituationsToJSON(value?: GetDetectedEventOverviewResponseDataSituations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'topic': value.topic,
    'title': value.title,
    'common': value.common,
    'readOnly': value.readOnly,
    'sentence': value.sentence,
    'ruleRef': value.ruleRef,
    'changed': value.changed,
    'overrides': value.overrides,
  };
}

