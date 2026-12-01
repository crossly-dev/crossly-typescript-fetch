import { exists, mapValues } from '../../runtime.ts';
export interface CreatePromoRulePreviewResponseDataLines {
  platformListingId: string;
  title: string;
  quantity: number;
  unitPriceCents: number;
  discountCents: number;
}

export function CreatePromoRulePreviewResponseDataLinesFromJSON(json: any): CreatePromoRulePreviewResponseDataLines {
  return CreatePromoRulePreviewResponseDataLinesFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewResponseDataLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponseDataLines {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'title': json['title'],
    'quantity': json['quantity'],
    'unitPriceCents': json['unitPriceCents'],
    'discountCents': json['discountCents'],
  };
}

export function CreatePromoRulePreviewResponseDataLinesToJSON(value?: CreatePromoRulePreviewResponseDataLines | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'title': value.title,
    'quantity': value.quantity,
    'unitPriceCents': value.unitPriceCents,
    'discountCents': value.discountCents,
  };
}

