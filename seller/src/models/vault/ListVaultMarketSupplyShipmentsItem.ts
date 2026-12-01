import { exists } from '../../runtime.ts';
import { GetVaultMarketSupplyShipmentResponseDropoffPartner, GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON, GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON } from './GetVaultMarketSupplyShipmentResponseDropoffPartner.ts';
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
	if (json == null) return json;
	return {
		'receivedUnits': json['receivedUnits'],
		'id': json['id'],
		'method': json['method'],
		'units': json['units'],
		'labelUrl': json['labelUrl'] ?? undefined,
		'trackingCode': json['trackingCode'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'labelError': json['labelError'] ?? undefined,
		'dropoffCode': json['dropoffCode'] ?? undefined,
		'dropoffPartner': !exists(json, 'dropoffPartner') ? undefined : GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON(json['dropoffPartner']),
		'insured': json['insured'],
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListVaultMarketSupplyShipmentsItemToJSON(value?: ListVaultMarketSupplyShipmentsItem | null): any {
	if (value == null) return value;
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
