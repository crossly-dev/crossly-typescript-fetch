import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateVaultMarketPartnerMeRequestServicesItem,
  UpdateVaultMarketPartnerMeRequestServicesItemFromJSON,
  UpdateVaultMarketPartnerMeRequestServicesItemFromJSONTyped,
  UpdateVaultMarketPartnerMeRequestServicesItemToJSON,
} from './UpdateVaultMarketPartnerMeRequestServicesItem.ts';

export interface UpdateVaultMarketPartnerMeRequest {
  postalCode?: string | null;
  hours?: { [key: string]: any; } | null;
  services?: Array<UpdateVaultMarketPartnerMeRequestServicesItem>;
  listed?: boolean;
}

export function UpdateVaultMarketPartnerMeRequestFromJSON(json: any): UpdateVaultMarketPartnerMeRequest {
  return UpdateVaultMarketPartnerMeRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketPartnerMeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'postalCode': !exists(json, 'postalCode') ? undefined : json['postalCode'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'services': !exists(json, 'services') ? undefined : ((json['services'] as Array<any>).map(UpdateVaultMarketPartnerMeRequestServicesItemFromJSON)),
    'listed': !exists(json, 'listed') ? undefined : json['listed'],
  };
}

export function UpdateVaultMarketPartnerMeRequestToJSON(value?: UpdateVaultMarketPartnerMeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'postalCode': value.postalCode,
    'hours': value.hours,
    'services': value.services === undefined ? undefined : ((value.services as Array<any>).map(UpdateVaultMarketPartnerMeRequestServicesItemToJSON)),
    'listed': value.listed,
  };
}

