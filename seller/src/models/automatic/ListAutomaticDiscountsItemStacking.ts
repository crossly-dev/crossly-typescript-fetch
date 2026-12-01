import { exists, mapValues } from '../../runtime.ts';
export interface ListAutomaticDiscountsItemStacking {
  withAutomatic: boolean;
  withLoyalty: boolean;
  withOtherCodes: boolean;
  /**
   * Lower runs first when two discounts compete (0..100).
   */
  priority: number;
}

export function ListAutomaticDiscountsItemStackingFromJSON(json: any): ListAutomaticDiscountsItemStacking {
  return ListAutomaticDiscountsItemStackingFromJSONTyped(json, false);
}

export function ListAutomaticDiscountsItemStackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListAutomaticDiscountsItemStacking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withAutomatic': json['withAutomatic'],
    'withLoyalty': json['withLoyalty'],
    'withOtherCodes': json['withOtherCodes'],
    'priority': json['priority'],
  };
}

export function ListAutomaticDiscountsItemStackingToJSON(value?: ListAutomaticDiscountsItemStacking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'withAutomatic': value.withAutomatic,
    'withLoyalty': value.withLoyalty,
    'withOtherCodes': value.withOtherCodes,
    'priority': value.priority,
  };
}

