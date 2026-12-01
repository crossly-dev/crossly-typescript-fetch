import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomaticDiscountRequestChannelsItem,
  CreateAutomaticDiscountRequestChannelsItemFromJSON,
  CreateAutomaticDiscountRequestChannelsItemFromJSONTyped,
  CreateAutomaticDiscountRequestChannelsItemToJSON,
} from './CreateAutomaticDiscountRequestChannelsItem.ts';
import {
  CreateAutomaticDiscountRequestExclusions,
  CreateAutomaticDiscountRequestExclusionsFromJSON,
  CreateAutomaticDiscountRequestExclusionsFromJSONTyped,
  CreateAutomaticDiscountRequestExclusionsToJSON,
} from './CreateAutomaticDiscountRequestExclusions.ts';
import {
  CreateAutomaticDiscountRequestSchedule,
  CreateAutomaticDiscountRequestScheduleFromJSON,
  CreateAutomaticDiscountRequestScheduleFromJSONTyped,
  CreateAutomaticDiscountRequestScheduleToJSON,
} from './CreateAutomaticDiscountRequestSchedule.ts';
import {
  CreateAutomaticDiscountRequestStacking,
  CreateAutomaticDiscountRequestStackingFromJSON,
  CreateAutomaticDiscountRequestStackingFromJSONTyped,
  CreateAutomaticDiscountRequestStackingToJSON,
} from './CreateAutomaticDiscountRequestStacking.ts';
import {
  CreatePromoRuleRequestConditionsEligible,
  CreatePromoRuleRequestConditionsEligibleFromJSON,
  CreatePromoRuleRequestConditionsEligibleFromJSONTyped,
  CreatePromoRuleRequestConditionsEligibleToJSON,
} from '../promo/CreatePromoRuleRequestConditionsEligible.ts';
import {
  MinQtyPercentBps,
  MinQtyPercentBpsFromJSON,
  MinQtyPercentBpsFromJSONTyped,
  MinQtyPercentBpsToJSON,
} from '../common/MinQtyPercentBps.ts';

export interface CreateAutomaticDiscountRequest {
  name: string;
  kind: CreateAutomaticDiscountRequestKindEnum;
  tiers: Array<MinQtyPercentBps>;
  appliesTo?: CreatePromoRuleRequestConditionsEligible;
  exclusions?: CreateAutomaticDiscountRequestExclusions;
  channels?: Array<CreateAutomaticDiscountRequestChannelsItem>;
  schedule?: CreateAutomaticDiscountRequestSchedule;
  stacking?: CreateAutomaticDiscountRequestStacking;
  active?: boolean;
}

export enum CreateAutomaticDiscountRequestKindEnum {
  Quantity = 'quantity',
  Mix = 'mix'
}

export function CreateAutomaticDiscountRequestFromJSON(json: any): CreateAutomaticDiscountRequest {
  return CreateAutomaticDiscountRequestFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': json['kind'],
    'tiers': ((json['tiers'] as Array<any>).map(MinQtyPercentBpsFromJSON)),
    'appliesTo': !exists(json, 'appliesTo') ? undefined : CreatePromoRuleRequestConditionsEligibleFromJSON(json['appliesTo']),
    'exclusions': !exists(json, 'exclusions') ? undefined : CreateAutomaticDiscountRequestExclusionsFromJSON(json['exclusions']),
    'channels': !exists(json, 'channels') ? undefined : ((json['channels'] as Array<any>).map(CreateAutomaticDiscountRequestChannelsItemFromJSON)),
    'schedule': !exists(json, 'schedule') ? undefined : CreateAutomaticDiscountRequestScheduleFromJSON(json['schedule']),
    'stacking': !exists(json, 'stacking') ? undefined : CreateAutomaticDiscountRequestStackingFromJSON(json['stacking']),
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function CreateAutomaticDiscountRequestToJSON(value?: CreateAutomaticDiscountRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'kind': value.kind,
    'tiers': ((value.tiers as Array<any>).map(MinQtyPercentBpsToJSON)),
    'appliesTo': CreatePromoRuleRequestConditionsEligibleToJSON(value.appliesTo),
    'exclusions': CreateAutomaticDiscountRequestExclusionsToJSON(value.exclusions),
    'channels': value.channels === undefined ? undefined : ((value.channels as Array<any>).map(CreateAutomaticDiscountRequestChannelsItemToJSON)),
    'schedule': CreateAutomaticDiscountRequestScheduleToJSON(value.schedule),
    'stacking': CreateAutomaticDiscountRequestStackingToJSON(value.stacking),
    'active': value.active,
  };
}

