import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomaticDiscountRequestStacking {
  withAutomatic?: boolean;
  withLoyalty?: boolean;
  withOtherCodes?: boolean;
  /**
   * Lower runs first when two discounts compete (0..100).
   */
  priority?: number;
}

export function CreateAutomaticDiscountRequestStackingFromJSON(json: any): CreateAutomaticDiscountRequestStacking {
  return CreateAutomaticDiscountRequestStackingFromJSONTyped(json, false);
}

export function CreateAutomaticDiscountRequestStackingFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountRequestStacking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withAutomatic': !exists(json, 'withAutomatic') ? undefined : json['withAutomatic'],
    'withLoyalty': !exists(json, 'withLoyalty') ? undefined : json['withLoyalty'],
    'withOtherCodes': !exists(json, 'withOtherCodes') ? undefined : json['withOtherCodes'],
    'priority': !exists(json, 'priority') ? undefined : json['priority'],
  };
}

export function CreateAutomaticDiscountRequestStackingToJSON(value?: CreateAutomaticDiscountRequestStacking | null): any {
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

