import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountCodeRequestRulesDisplay {
  badge?: boolean;
  banner?: boolean;
  bannerText?: string | null;
  /**
   * Code only: never advertised anywhere.
   */
  hidden?: boolean;
}

export function CreateDiscountCodeRequestRulesDisplayFromJSON(json: any): CreateDiscountCodeRequestRulesDisplay {
  return CreateDiscountCodeRequestRulesDisplayFromJSONTyped(json, false);
}

export function CreateDiscountCodeRequestRulesDisplayFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesDisplay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'badge': !exists(json, 'badge') ? undefined : json['badge'],
    'banner': !exists(json, 'banner') ? undefined : json['banner'],
    'bannerText': !exists(json, 'bannerText') ? undefined : json['bannerText'],
    'hidden': !exists(json, 'hidden') ? undefined : json['hidden'],
  };
}

export function CreateDiscountCodeRequestRulesDisplayToJSON(value?: CreateDiscountCodeRequestRulesDisplay | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'badge': value.badge,
    'banner': value.banner,
    'bannerText': value.bannerText,
    'hidden': value.hidden,
  };
}

