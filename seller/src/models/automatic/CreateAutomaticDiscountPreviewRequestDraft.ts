import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomaticDiscountPreviewRequestDraftChannelsItem,
  CreateAutomaticDiscountPreviewRequestDraftChannelsItemFromJSON,
  CreateAutomaticDiscountPreviewRequestDraftChannelsItemFromJSONTyped,
  CreateAutomaticDiscountPreviewRequestDraftChannelsItemToJSON,
} from './CreateAutomaticDiscountPreviewRequestDraftChannelsItem.ts';
import {
  CreateAutomaticDiscountRequestExclusions,
  CreateAutomaticDiscountRequestExclusionsFromJSON,
  CreateAutomaticDiscountRequestExclusionsFromJSONTyped,
  CreateAutomaticDiscountRequestExclusionsToJSON,
} from './CreateAutomaticDiscountRequestExclusions.ts';
import {
  CreateAutomaticDiscountRequestStacking,
  CreateAutomaticDiscountRequestStackingFromJSON,
  CreateAutomaticDiscountRequestStackingFromJSONTyped,
  CreateAutomaticDiscountRequestStackingToJSON,
} from './CreateAutomaticDiscountRequestStacking.ts';
import {
  CreateDiscountCodeRequestRulesSchedule,
  CreateDiscountCodeRequestRulesScheduleFromJSON,
  CreateDiscountCodeRequestRulesScheduleFromJSONTyped,
  CreateDiscountCodeRequestRulesScheduleToJSON,
} from '../discount/CreateDiscountCodeRequestRulesSchedule.ts';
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

export interface CreateAutomaticDiscountPreviewRequestDraft {
  name: string;
  kind: CreateAutomaticDiscountPreviewRequestDraftKindEnum;
  tiers: Array<MinQtyPercentBps>;
  appliesTo?: CreatePromoRuleRequestConditionsEligible;
  exclusions?: CreateAutomaticDiscountRequestExclusions;
  channels?: Array<CreateAutomaticDiscountPreviewRequestDraftChannelsItem>;
  schedule?: CreateDiscountCodeRequestRulesSchedule;
  stacking?: CreateAutomaticDiscountRequestStacking;
  active?: boolean;
}

export enum CreateAutomaticDiscountPreviewRequestDraftKindEnum {
  Quantity = 'quantity',
  Mix = 'mix'
}

export function CreateAutomaticDiscountPreviewRequestDraftFromJSON(json: any): CreateAutomaticDiscountPreviewRequestDraft {
  return CreateAutomaticDiscountPreviewRequestDraftFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountPreviewRequestDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewRequestDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': json['kind'],
    'tiers': ((json['tiers'] as Array<any>).map(MinQtyPercentBpsFromJSON)),
    'appliesTo': !exists(json, 'appliesTo') ? undefined : CreatePromoRuleRequestConditionsEligibleFromJSON(json['appliesTo']),
    'exclusions': !exists(json, 'exclusions') ? undefined : CreateAutomaticDiscountRequestExclusionsFromJSON(json['exclusions']),
    'channels': !exists(json, 'channels') ? undefined : ((json['channels'] as Array<any>).map(CreateAutomaticDiscountPreviewRequestDraftChannelsItemFromJSON)),
    'schedule': !exists(json, 'schedule') ? undefined : CreateDiscountCodeRequestRulesScheduleFromJSON(json['schedule']),
    'stacking': !exists(json, 'stacking') ? undefined : CreateAutomaticDiscountRequestStackingFromJSON(json['stacking']),
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function CreateAutomaticDiscountPreviewRequestDraftToJSON(value?: CreateAutomaticDiscountPreviewRequestDraft | null): any {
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
    'channels': value.channels === undefined ? undefined : ((value.channels as Array<any>).map(CreateAutomaticDiscountPreviewRequestDraftChannelsItemToJSON)),
    'schedule': CreateDiscountCodeRequestRulesScheduleToJSON(value.schedule),
    'stacking': CreateAutomaticDiscountRequestStackingToJSON(value.stacking),
    'active': value.active,
  };
}

