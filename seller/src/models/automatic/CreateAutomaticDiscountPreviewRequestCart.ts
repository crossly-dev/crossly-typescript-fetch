import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomaticDiscountPreviewRequestCart {
  platformListingId: string;
  quantity: number;
  unitPriceCents?: number;
}

export function CreateAutomaticDiscountPreviewRequestCartFromJSON(json: any): CreateAutomaticDiscountPreviewRequestCart {
  return CreateAutomaticDiscountPreviewRequestCartFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountPreviewRequestCartFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewRequestCart {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'quantity': json['quantity'],
    'unitPriceCents': !exists(json, 'unitPriceCents') ? undefined : json['unitPriceCents'],
  };
}

export function CreateAutomaticDiscountPreviewRequestCartToJSON(value?: CreateAutomaticDiscountPreviewRequestCart | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'quantity': value.quantity,
    'unitPriceCents': value.unitPriceCents,
  };
}

