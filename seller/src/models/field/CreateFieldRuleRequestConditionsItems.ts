import { exists, mapValues } from '../../runtime.ts';
export interface CreateFieldRuleRequestConditionsItems {
  field: CreateFieldRuleRequestConditionsItemsFieldEnum;
  op: CreateFieldRuleRequestConditionsItemsOpEnum;
  /**
   * Text, a number (price, in DOLLARS), or a list for in / not_in.
   */
  value?: any | null;
  /**
   * Upper bound for `between` (price, DOLLARS, inclusive).
   */
  valueMax?: number;
}

export enum CreateFieldRuleRequestConditionsItemsFieldEnum {
  Brand = 'brand',
  Description = 'description',
  Category = 'category',
  Sku = 'sku',
  Condition = 'condition',
  Size = 'size',
  Material = 'material',
  Color = 'color',
  Title = 'title',
  Price = 'price',
  Tag = 'tag'
}/**
*/
export enum CreateFieldRuleRequestConditionsItemsOpEnum {
  In = 'in',
  Matches = 'matches',
  Eq = 'eq',
  Gt = 'gt',
  Gte = 'gte',
  Lt = 'lt',
  Lte = 'lte',
  Between = 'between',
  Contains = 'contains',
  NotContains = 'not_contains',
  StartsWith = 'starts_with',
  EndsWith = 'ends_with',
  NotIn = 'not_in',
  IsEmpty = 'is_empty',
  Equals = 'equals',
  NotEquals = 'not_equals',
  IsNotEmpty = 'is_not_empty'
}

export function CreateFieldRuleRequestConditionsItemsFromJSON(json: any): CreateFieldRuleRequestConditionsItems {
  return CreateFieldRuleRequestConditionsItemsFromJSONTyped(json, false);
}

export function CreateFieldRuleRequestConditionsItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRuleRequestConditionsItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'field': json['field'],
    'op': json['op'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'valueMax': !exists(json, 'valueMax') ? undefined : json['valueMax'],
  };
}

export function CreateFieldRuleRequestConditionsItemsToJSON(value?: CreateFieldRuleRequestConditionsItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'field': value.field,
    'op': value.op,
    'value': value.value,
    'valueMax': value.valueMax,
  };
}

