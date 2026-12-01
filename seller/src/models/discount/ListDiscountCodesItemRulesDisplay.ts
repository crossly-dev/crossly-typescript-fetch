import { exists, mapValues } from '../../runtime.ts';
export interface ListDiscountCodesItemRulesDisplay {
  badge: boolean;
  banner: boolean;
  bannerText?: string | null;
  /**
   * Code only: never advertised anywhere.
   */
  hidden: boolean;
}

export function ListDiscountCodesItemRulesDisplayFromJSON(json: any): ListDiscountCodesItemRulesDisplay {
  return ListDiscountCodesItemRulesDisplayFromJSONTyped(json, false);
}

export function ListDiscountCodesItemRulesDisplayFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesDisplay {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'badge': json['badge'],
    'banner': json['banner'],
    'bannerText': !exists(json, 'bannerText') ? undefined : json['bannerText'],
    'hidden': json['hidden'],
  };
}

export function ListDiscountCodesItemRulesDisplayToJSON(value?: ListDiscountCodesItemRulesDisplay | null): any {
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

