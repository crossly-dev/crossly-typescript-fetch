import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSupplyShipmentResponseDropoffPartner {
  id: string;
  shopName?: string | null;
}

export function GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON(json: any): GetVaultMarketSupplyShipmentResponseDropoffPartner {
  return GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyShipmentResponseDropoffPartner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shopName': !exists(json, 'shopName') ? undefined : json['shopName'],
  };
}

export function GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON(value?: GetVaultMarketSupplyShipmentResponseDropoffPartner | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'shopName': value.shopName,
  };
}

