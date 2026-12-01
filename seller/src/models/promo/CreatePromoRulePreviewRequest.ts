import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomaticDiscountPreviewRequestCart,
  CreateAutomaticDiscountPreviewRequestCartFromJSON,
  CreateAutomaticDiscountPreviewRequestCartFromJSONTyped,
  CreateAutomaticDiscountPreviewRequestCartToJSON,
} from '../automatic/CreateAutomaticDiscountPreviewRequestCart.ts';
import {
  CreatePromoRulePreviewRequestDraft,
  CreatePromoRulePreviewRequestDraftFromJSON,
  CreatePromoRulePreviewRequestDraftFromJSONTyped,
  CreatePromoRulePreviewRequestDraftToJSON,
} from './CreatePromoRulePreviewRequestDraft.ts';

export interface CreatePromoRulePreviewRequest {
  cart: Array<CreateAutomaticDiscountPreviewRequestCart>;
  draft?: CreatePromoRulePreviewRequestDraft;
}

export function CreatePromoRulePreviewRequestFromJSON(json: any): CreatePromoRulePreviewRequest {
  return CreatePromoRulePreviewRequestFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cart': ((json['cart'] as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartFromJSON)),
    'draft': !exists(json, 'draft') ? undefined : CreatePromoRulePreviewRequestDraftFromJSON(json['draft']),
  };
}

export function CreatePromoRulePreviewRequestToJSON(value?: CreatePromoRulePreviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cart': ((value.cart as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartToJSON)),
    'draft': CreatePromoRulePreviewRequestDraftToJSON(value.draft),
  };
}

