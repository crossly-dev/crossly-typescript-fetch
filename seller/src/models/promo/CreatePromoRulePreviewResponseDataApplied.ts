import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePromoRulePreviewResponseDataAppliedShort,
  CreatePromoRulePreviewResponseDataAppliedShortFromJSON,
  CreatePromoRulePreviewResponseDataAppliedShortFromJSONTyped,
  CreatePromoRulePreviewResponseDataAppliedShortToJSON,
} from './CreatePromoRulePreviewResponseDataAppliedShort.ts';

export interface CreatePromoRulePreviewResponseDataApplied {
  ruleId: string;
  name: string;
  kind: CreatePromoRulePreviewResponseDataAppliedKindEnum;
  /**
   * Cents the rule gives (0 for free shipping and for a rule that did not apply).
   */
  cents: number;
  /**
   * A sentence a buyer or seller can read: what it gave, or what is missing.
   */
  text: string;
  _short?: CreatePromoRulePreviewResponseDataAppliedShort | null;
}

export enum CreatePromoRulePreviewResponseDataAppliedKindEnum {
  TieredBundle = 'tiered_bundle',
  Bogo = 'bogo',
  FreeGift = 'free_gift',
  SpendThreshold = 'spend_threshold',
  FreeShippingThreshold = 'free_shipping_threshold'
}

export function CreatePromoRulePreviewResponseDataAppliedFromJSON(json: any): CreatePromoRulePreviewResponseDataApplied {
  return CreatePromoRulePreviewResponseDataAppliedFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewResponseDataAppliedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponseDataApplied {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ruleId': json['ruleId'],
    'name': json['name'],
    'kind': json['kind'],
    'cents': json['cents'],
    'text': json['text'],
    '_short': !exists(json, 'short') ? undefined : CreatePromoRulePreviewResponseDataAppliedShortFromJSON(json['short']),
  };
}

export function CreatePromoRulePreviewResponseDataAppliedToJSON(value?: CreatePromoRulePreviewResponseDataApplied | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ruleId': value.ruleId,
    'name': value.name,
    'kind': value.kind,
    'cents': value.cents,
    'text': value.text,
    'short': CreatePromoRulePreviewResponseDataAppliedShortToJSON(value._short),
  };
}

