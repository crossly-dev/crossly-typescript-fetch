import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSupplyShipmentResponseDropoffPartner,
  GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON,
  GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSONTyped,
  GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON,
} from './GetVaultMarketSupplyShipmentResponseDropoffPartner.ts';
import {
  GetVaultMarketSupplyShipmentResponseItems,
  GetVaultMarketSupplyShipmentResponseItemsFromJSON,
  GetVaultMarketSupplyShipmentResponseItemsFromJSONTyped,
  GetVaultMarketSupplyShipmentResponseItemsToJSON,
} from './GetVaultMarketSupplyShipmentResponseItems.ts';

export interface GetVaultMarketSupplyShipmentResponse {
  receivedUnits: number;
  items: Array<GetVaultMarketSupplyShipmentResponseItems>;
  id: string;
  method: GetVaultMarketSupplyShipmentResponseMethodEnum;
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

export enum GetVaultMarketSupplyShipmentResponseMethodEnum {
  Label = 'label',
  Dropoff = 'dropoff'
}

export function GetVaultMarketSupplyShipmentResponseFromJSON(json: any): GetVaultMarketSupplyShipmentResponse {
  return GetVaultMarketSupplyShipmentResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyShipmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyShipmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'receivedUnits': json['receivedUnits'],
    'items': ((json['items'] as Array<any>).map(GetVaultMarketSupplyShipmentResponseItemsFromJSON)),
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

export function GetVaultMarketSupplyShipmentResponseToJSON(value?: GetVaultMarketSupplyShipmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'receivedUnits': value.receivedUnits,
    'items': ((value.items as Array<any>).map(GetVaultMarketSupplyShipmentResponseItemsToJSON)),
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

