import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketPartnerMeResponseProfile {
  postalCode?: string | null;
  hours?: { [key: string]: any; } | null;
  services: Array<string>;
  listed: boolean;
}

export function UpdateVaultMarketPartnerMeResponseProfileFromJSON(json: any): UpdateVaultMarketPartnerMeResponseProfile {
  return UpdateVaultMarketPartnerMeResponseProfileFromJSONTyped(json, false);
}

export function UpdateVaultMarketPartnerMeResponseProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeResponseProfile {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'postalCode': !exists(json, 'postalCode') ? undefined : json['postalCode'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'services': json['services'],
    'listed': json['listed'],
  };
}

export function UpdateVaultMarketPartnerMeResponseProfileToJSON(value?: UpdateVaultMarketPartnerMeResponseProfile | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'postalCode': value.postalCode,
    'hours': value.hours,
    'services': value.services,
    'listed': value.listed,
  };
}

