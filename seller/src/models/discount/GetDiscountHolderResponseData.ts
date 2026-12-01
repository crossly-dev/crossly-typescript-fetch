import { exists, mapValues } from '../../runtime.ts';
import {
  GetDiscountHolderResponseDataChannelsItem,
  GetDiscountHolderResponseDataChannelsItemFromJSON,
  GetDiscountHolderResponseDataChannelsItemFromJSONTyped,
  GetDiscountHolderResponseDataChannelsItemToJSON,
} from './GetDiscountHolderResponseDataChannelsItem.ts';
import {
  GetDiscountHolderResponseDataUsage,
  GetDiscountHolderResponseDataUsageFromJSON,
  GetDiscountHolderResponseDataUsageFromJSONTyped,
  GetDiscountHolderResponseDataUsageToJSON,
} from './GetDiscountHolderResponseDataUsage.ts';
import {
  ListAutomaticDiscountsItemExclusions,
  ListAutomaticDiscountsItemExclusionsFromJSON,
  ListAutomaticDiscountsItemExclusionsFromJSONTyped,
  ListAutomaticDiscountsItemExclusionsToJSON,
} from '../automatic/ListAutomaticDiscountsItemExclusions.ts';
import {
  ListAutomaticDiscountsItemSchedule,
  ListAutomaticDiscountsItemScheduleFromJSON,
  ListAutomaticDiscountsItemScheduleFromJSONTyped,
  ListAutomaticDiscountsItemScheduleToJSON,
} from '../automatic/ListAutomaticDiscountsItemSchedule.ts';
import {
  ListAutomaticDiscountsItemStacking,
  ListAutomaticDiscountsItemStackingFromJSON,
  ListAutomaticDiscountsItemStackingFromJSONTyped,
  ListAutomaticDiscountsItemStackingToJSON,
} from '../automatic/ListAutomaticDiscountsItemStacking.ts';
import {
  ListDiscountHoldersItemHolder,
  ListDiscountHoldersItemHolderFromJSON,
  ListDiscountHoldersItemHolderFromJSONTyped,
  ListDiscountHoldersItemHolderToJSON,
} from './ListDiscountHoldersItemHolder.ts';
import {
  ListDiscountHoldersItemLimits,
  ListDiscountHoldersItemLimitsFromJSON,
  ListDiscountHoldersItemLimitsFromJSONTyped,
  ListDiscountHoldersItemLimitsToJSON,
} from './ListDiscountHoldersItemLimits.ts';
import {
  ListPromoRulesItemConditionsEligible,
  ListPromoRulesItemConditionsEligibleFromJSON,
  ListPromoRulesItemConditionsEligibleFromJSONTyped,
  ListPromoRulesItemConditionsEligibleToJSON,
} from '../promo/ListPromoRulesItemConditionsEligible.ts';

export interface GetDiscountHolderResponseData {
  id: string;
  storefrontId?: string | null;
  name: string;
  kind: string;
  holder: ListDiscountHoldersItemHolder;
  percentBps: number;
  appliesTo: ListPromoRulesItemConditionsEligible;
  exclusions: ListAutomaticDiscountsItemExclusions;
  channels: Array<GetDiscountHolderResponseDataChannelsItem>;
  schedule: ListAutomaticDiscountsItemSchedule;
  stacking: ListAutomaticDiscountsItemStacking;
  limits: ListDiscountHoldersItemLimits;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  usage: GetDiscountHolderResponseDataUsage;
}

export function GetDiscountHolderResponseDataFromJSON(json: any): GetDiscountHolderResponseData {
  return GetDiscountHolderResponseDataFromJSONTyped(json, false);
}

export function GetDiscountHolderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDiscountHolderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'name': json['name'],
    'kind': json['kind'],
    'holder': ListDiscountHoldersItemHolderFromJSON(json['holder']),
    'percentBps': json['percentBps'],
    'appliesTo': ListPromoRulesItemConditionsEligibleFromJSON(json['appliesTo']),
    'exclusions': ListAutomaticDiscountsItemExclusionsFromJSON(json['exclusions']),
    'channels': ((json['channels'] as Array<any>).map(GetDiscountHolderResponseDataChannelsItemFromJSON)),
    'schedule': ListAutomaticDiscountsItemScheduleFromJSON(json['schedule']),
    'stacking': ListAutomaticDiscountsItemStackingFromJSON(json['stacking']),
    'limits': ListDiscountHoldersItemLimitsFromJSON(json['limits']),
    'active': json['active'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'usage': GetDiscountHolderResponseDataUsageFromJSON(json['usage']),
  };
}

export function GetDiscountHolderResponseDataToJSON(value?: GetDiscountHolderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'name': value.name,
    'kind': value.kind,
    'holder': ListDiscountHoldersItemHolderToJSON(value.holder),
    'percentBps': value.percentBps,
    'appliesTo': ListPromoRulesItemConditionsEligibleToJSON(value.appliesTo),
    'exclusions': ListAutomaticDiscountsItemExclusionsToJSON(value.exclusions),
    'channels': ((value.channels as Array<any>).map(GetDiscountHolderResponseDataChannelsItemToJSON)),
    'schedule': ListAutomaticDiscountsItemScheduleToJSON(value.schedule),
    'stacking': ListAutomaticDiscountsItemStackingToJSON(value.stacking),
    'limits': ListDiscountHoldersItemLimitsToJSON(value.limits),
    'active': value.active,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'usage': GetDiscountHolderResponseDataUsageToJSON(value.usage),
  };
}

