import { exists, mapValues } from '../../runtime.ts';
/**
 * When it did not apply: how far the cart is from it.
 */
export interface CreatePromoRulePreviewResponseDataAppliedShort {
  items?: number | null;
  cents?: number | null;
}

export function CreatePromoRulePreviewResponseDataAppliedShortFromJSON(json: any): CreatePromoRulePreviewResponseDataAppliedShort {
  return CreatePromoRulePreviewResponseDataAppliedShortFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewResponseDataAppliedShortFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponseDataAppliedShort {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': !exists(json, 'items') ? undefined : json['items'],
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
  };
}

export function CreatePromoRulePreviewResponseDataAppliedShortToJSON(value?: CreatePromoRulePreviewResponseDataAppliedShort | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
    'cents': value.cents,
  };
}

