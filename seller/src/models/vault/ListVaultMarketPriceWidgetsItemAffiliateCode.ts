import { exists, mapValues } from '../../runtime.ts';
/**
 * The code on the row, and whether the widget links through it now.
 */
export interface ListVaultMarketPriceWidgetsItemAffiliateCode {
  id: string;
  code?: string | null;
  linked: boolean;
}

export function ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSON(json: any): ListVaultMarketPriceWidgetsItemAffiliateCode {
  return ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSONTyped(json, false);
}

export function ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItemAffiliateCode {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'linked': json['linked'],
  };
}

export function ListVaultMarketPriceWidgetsItemAffiliateCodeToJSON(value?: ListVaultMarketPriceWidgetsItemAffiliateCode | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'linked': value.linked,
  };
}

