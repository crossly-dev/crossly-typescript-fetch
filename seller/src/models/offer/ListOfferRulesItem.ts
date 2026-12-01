import { exists, mapValues } from '../../runtime.ts';
import {
  ListOfferRulesItemConfig,
  ListOfferRulesItemConfigFromJSON,
  ListOfferRulesItemConfigFromJSONTyped,
  ListOfferRulesItemConfigToJSON,
} from './ListOfferRulesItemConfig.ts';

export interface ListOfferRulesItem {
  id: string;
  platform: string;
  mode: ListOfferRulesItemModeEnum;
  name: string;
  /**
   * The workflow's own `active` flag.
   */
  active: boolean;
  config: ListOfferRulesItemConfig;
  workflowId: string;
  storefrontId?: string | null;
  lastRunAt?: string | null;
  runCount: number;
  createdAt: string;
  updatedAt: string;
}

export enum ListOfferRulesItemModeEnum {
  Watchers = 'watchers',
  Likers = 'likers'
}

export function ListOfferRulesItemFromJSON(json: any): ListOfferRulesItem {
  return ListOfferRulesItemFromJSONTyped(json, false);
}

export function ListOfferRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOfferRulesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'mode': json['mode'],
    'name': json['name'],
    'active': json['active'],
    'config': ListOfferRulesItemConfigFromJSON(json['config']),
    'workflowId': json['workflowId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : json['lastRunAt'],
    'runCount': json['runCount'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListOfferRulesItemToJSON(value?: ListOfferRulesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'mode': value.mode,
    'name': value.name,
    'active': value.active,
    'config': ListOfferRulesItemConfigToJSON(value.config),
    'workflowId': value.workflowId,
    'storefrontId': value.storefrontId,
    'lastRunAt': value.lastRunAt,
    'runCount': value.runCount,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

