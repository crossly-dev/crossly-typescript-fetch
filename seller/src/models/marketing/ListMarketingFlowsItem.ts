import { exists, mapValues } from '../../runtime.ts';
import {
  ListMarketingFlowsItemAutoCode,
  ListMarketingFlowsItemAutoCodeFromJSON,
  ListMarketingFlowsItemAutoCodeFromJSONTyped,
  ListMarketingFlowsItemAutoCodeToJSON,
} from './ListMarketingFlowsItemAutoCode.ts';

export interface ListMarketingFlowsItem {
  kind: ListMarketingFlowsItemKindEnum;
  label: string;
  description: string;
  trigger: string;
  enabled: boolean;
  delay: number;
  delayUnit: ListMarketingFlowsItemDelayUnitEnum;
  autoCode: ListMarketingFlowsItemAutoCode;
  subject: string;
  intro: string;
  footerAddress?: string | null;
  updatedAt?: string | null;
}

export enum ListMarketingFlowsItemKindEnum {
  BackInStock = 'back_in_stock',
  AbandonedCart = 'abandoned_cart',
  BrowseAbandon = 'browse_abandon',
  WinBack = 'win_back',
  PostPurchase = 'post_purchase'
}/**
*/
export enum ListMarketingFlowsItemDelayUnitEnum {
  Days = 'days',
  Hours = 'hours'
}

export function ListMarketingFlowsItemFromJSON(json: any): ListMarketingFlowsItem {
  return ListMarketingFlowsItemFromJSONTyped(json, false);
}

export function ListMarketingFlowsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingFlowsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'description': json['description'],
    'trigger': json['trigger'],
    'enabled': json['enabled'],
    'delay': json['delay'],
    'delayUnit': json['delayUnit'],
    'autoCode': ListMarketingFlowsItemAutoCodeFromJSON(json['autoCode']),
    'subject': json['subject'],
    'intro': json['intro'],
    'footerAddress': !exists(json, 'footerAddress') ? undefined : json['footerAddress'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function ListMarketingFlowsItemToJSON(value?: ListMarketingFlowsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'label': value.label,
    'description': value.description,
    'trigger': value.trigger,
    'enabled': value.enabled,
    'delay': value.delay,
    'delayUnit': value.delayUnit,
    'autoCode': ListMarketingFlowsItemAutoCodeToJSON(value.autoCode),
    'subject': value.subject,
    'intro': value.intro,
    'footerAddress': value.footerAddress,
    'updatedAt': value.updatedAt,
  };
}

