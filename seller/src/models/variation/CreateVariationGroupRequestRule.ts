import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupRequestRule {
  minQty?: number;
  minSpendCents?: number;
  note?: string;
  allowPairWithAnyItem?: boolean;
}

export function CreateVariationGroupRequestRuleFromJSON(json: any): CreateVariationGroupRequestRule {
  return CreateVariationGroupRequestRuleFromJSONTyped(json, false);
}

export function CreateVariationGroupRequestRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupRequestRule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minQty': !exists(json, 'minQty') ? undefined : json['minQty'],
    'minSpendCents': !exists(json, 'minSpendCents') ? undefined : json['minSpendCents'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'allowPairWithAnyItem': !exists(json, 'allowPairWithAnyItem') ? undefined : json['allowPairWithAnyItem'],
  };
}

export function CreateVariationGroupRequestRuleToJSON(value?: CreateVariationGroupRequestRule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minQty': value.minQty,
    'minSpendCents': value.minSpendCents,
    'note': value.note,
    'allowPairWithAnyItem': value.allowPairWithAnyItem,
  };
}

