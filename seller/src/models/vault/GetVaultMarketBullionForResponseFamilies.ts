import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketBullionForResponseFamilies {
  slug: string;
  label: string;
  mint?: string | null;
}

export function GetVaultMarketBullionForResponseFamiliesFromJSON(json: any): GetVaultMarketBullionForResponseFamilies {
  return GetVaultMarketBullionForResponseFamiliesFromJSONTyped(json, false);
}

export function GetVaultMarketBullionForResponseFamiliesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionForResponseFamilies {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'label': json['label'],
    'mint': !exists(json, 'mint') ? undefined : json['mint'],
  };
}

export function GetVaultMarketBullionForResponseFamiliesToJSON(value?: GetVaultMarketBullionForResponseFamilies | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'label': value.label,
    'mint': value.mint,
  };
}

