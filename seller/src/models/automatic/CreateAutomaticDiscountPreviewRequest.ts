import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomaticDiscountPreviewRequestCart,
  CreateAutomaticDiscountPreviewRequestCartFromJSON,
  CreateAutomaticDiscountPreviewRequestCartFromJSONTyped,
  CreateAutomaticDiscountPreviewRequestCartToJSON,
} from './CreateAutomaticDiscountPreviewRequestCart.ts';
import {
  CreateAutomaticDiscountPreviewRequestDraft,
  CreateAutomaticDiscountPreviewRequestDraftFromJSON,
  CreateAutomaticDiscountPreviewRequestDraftFromJSONTyped,
  CreateAutomaticDiscountPreviewRequestDraftToJSON,
} from './CreateAutomaticDiscountPreviewRequestDraft.ts';

export interface CreateAutomaticDiscountPreviewRequest {
  cart: Array<CreateAutomaticDiscountPreviewRequestCart>;
  draft?: CreateAutomaticDiscountPreviewRequestDraft;
}

export function CreateAutomaticDiscountPreviewRequestFromJSON(json: any): CreateAutomaticDiscountPreviewRequest {
  return CreateAutomaticDiscountPreviewRequestFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cart': ((json['cart'] as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartFromJSON)),
    'draft': !exists(json, 'draft') ? undefined : CreateAutomaticDiscountPreviewRequestDraftFromJSON(json['draft']),
  };
}

export function CreateAutomaticDiscountPreviewRequestToJSON(value?: CreateAutomaticDiscountPreviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cart': ((value.cart as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartToJSON)),
    'draft': CreateAutomaticDiscountPreviewRequestDraftToJSON(value.draft),
  };
}

