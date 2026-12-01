import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePromoRulePreviewResponseDataApplied,
  CreatePromoRulePreviewResponseDataAppliedFromJSON,
  CreatePromoRulePreviewResponseDataAppliedFromJSONTyped,
  CreatePromoRulePreviewResponseDataAppliedToJSON,
} from './CreatePromoRulePreviewResponseDataApplied.ts';
import {
  CreatePromoRulePreviewResponseDataLines,
  CreatePromoRulePreviewResponseDataLinesFromJSON,
  CreatePromoRulePreviewResponseDataLinesFromJSONTyped,
  CreatePromoRulePreviewResponseDataLinesToJSON,
} from './CreatePromoRulePreviewResponseDataLines.ts';

export interface CreatePromoRulePreviewResponseData {
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
  freeShipping: boolean;
  lines: Array<CreatePromoRulePreviewResponseDataLines>;
  applied: Array<CreatePromoRulePreviewResponseDataApplied>;
  missed: Array<CreatePromoRulePreviewResponseDataApplied>;
}

export function CreatePromoRulePreviewResponseDataFromJSON(json: any): CreatePromoRulePreviewResponseData {
  return CreatePromoRulePreviewResponseDataFromJSONTyped(json, false);
}

export function CreatePromoRulePreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subtotalCents': json['subtotalCents'],
    'discountCents': json['discountCents'],
    'totalCents': json['totalCents'],
    'freeShipping': json['freeShipping'],
    'lines': ((json['lines'] as Array<any>).map(CreatePromoRulePreviewResponseDataLinesFromJSON)),
    'applied': ((json['applied'] as Array<any>).map(CreatePromoRulePreviewResponseDataAppliedFromJSON)),
    'missed': ((json['missed'] as Array<any>).map(CreatePromoRulePreviewResponseDataAppliedFromJSON)),
  };
}

export function CreatePromoRulePreviewResponseDataToJSON(value?: CreatePromoRulePreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subtotalCents': value.subtotalCents,
    'discountCents': value.discountCents,
    'totalCents': value.totalCents,
    'freeShipping': value.freeShipping,
    'lines': ((value.lines as Array<any>).map(CreatePromoRulePreviewResponseDataLinesToJSON)),
    'applied': ((value.applied as Array<any>).map(CreatePromoRulePreviewResponseDataAppliedToJSON)),
    'missed': ((value.missed as Array<any>).map(CreatePromoRulePreviewResponseDataAppliedToJSON)),
  };
}

