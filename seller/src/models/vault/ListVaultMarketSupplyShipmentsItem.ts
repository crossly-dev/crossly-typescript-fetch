import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSupplyShipmentResponseDropoffPartner,
  GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON,
  GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSONTyped,
  GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON,
} from './GetVaultMarketSupplyShipmentResponseDropoffPartner.ts';

export interface ListVaultMarketSupplyShipmentsItem {
  receivedUnits: number;
  id: string;
  method: ListVaultMarketSupplyShipmentsItemMethodEnum;
  units: number;
  labelUrl?: string | null;
  trackingCode?: string | null;
  carrier?: string | null;
  labelError?: string | null;
  dropoffCode?: string | null;
  dropoffPartner?: GetVaultMarketSupplyShipmentResponseDropoffPartner | null;
  insured: boolean;
  declaredValueCents?: number | null;
  createdAt: string;
}

export enum ListVaultMarketSupplyShipmentsItemMethodEnum {
  Label = 'label',
  Dropoff = 'dropoff'
}

export function ListVaultMarketSupplyShipmentsItemFromJSON(json: any): ListVaultMarketSupplyShipmentsItem {
  return ListVaultMarketSupplyShipmentsItemFromJSONTyped(json, false);
}

export function ListVaultMarketSupplyShipmentsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSupplyShipmentsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receivedUnits': json['receivedUnits'],
    'id': json['id'],
    'method': json['method'],
    'units': json['units'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'trackingCode': !exists(json, 'trackingCode') ? undefined : json['trackingCode'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
    'dropoffCode': !exists(json, 'dropoffCode') ? undefined : json['dropoffCode'],
    'dropoffPartner': !exists(json, 'dropoffPartner') ? undefined : GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON(json['dropoffPartner']),
    'insured': json['insured'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketSupplyShipmentsItemToJSON(value?: ListVaultMarketSupplyShipmentsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receivedUnits': value.receivedUnits,
    'id': value.id,
    'method': value.method,
    'units': value.units,
    'labelUrl': value.labelUrl,
    'trackingCode': value.trackingCode,
    'carrier': value.carrier,
    'labelError': value.labelError,
    'dropoffCode': value.dropoffCode,
    'dropoffPartner': GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON(value.dropoffPartner),
    'insured': value.insured,
    'declaredValueCents': value.declaredValueCents,
    'createdAt': value.createdAt,
  };
}

