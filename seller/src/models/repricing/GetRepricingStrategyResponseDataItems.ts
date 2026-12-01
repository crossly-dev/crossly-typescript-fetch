import { exists, mapValues } from '../../runtime.ts';
export interface GetRepricingStrategyResponseDataItems {
  kind: GetRepricingStrategyResponseDataItemsKindEnum;
  label: string;
  description: string;
  /**
   * Whether it reads competing listings (and so holds on thin data).
   */
  usesComps: boolean;
  /**
   * Which way it may move a price.
   */
  direction: GetRepricingStrategyResponseDataItemsDirectionEnum;
  params: Array<{ [key: string]: any; }>;
}

export enum GetRepricingStrategyResponseDataItemsKindEnum {
  UndercutLowest = 'undercut_lowest',
  MatchMarket = 'match_market',
  ScheduledDecay = 'scheduled_decay',
  RaiseBack = 'raise_back',
  SoldMedian = 'sold_median'
}/**
*/
export enum GetRepricingStrategyResponseDataItemsDirectionEnum {
  Up = 'up',
  Down = 'down',
  Both = 'both'
}

export function GetRepricingStrategyResponseDataItemsFromJSON(json: any): GetRepricingStrategyResponseDataItems {
  return GetRepricingStrategyResponseDataItemsFromJSONTyped(json, false);
}

export function GetRepricingStrategyResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRepricingStrategyResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'label': json['label'],
    'description': json['description'],
    'usesComps': json['usesComps'],
    'direction': json['direction'],
    'params': json['params'],
  };
}

export function GetRepricingStrategyResponseDataItemsToJSON(value?: GetRepricingStrategyResponseDataItems | null): any {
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
    'usesComps': value.usesComps,
    'direction': value.direction,
    'params': value.params,
  };
}

