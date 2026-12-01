import { exists } from '../../runtime.ts';
import { GetVaultMarketSupplyShipmentResponseDropoffPartner, GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON, GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON } from './GetVaultMarketSupplyShipmentResponseDropoffPartner.ts';
import { GetVaultMarketSupplyShipmentResponseItems, GetVaultMarketSupplyShipmentResponseItemsFromJSON, GetVaultMarketSupplyShipmentResponseItemsToJSON } from './GetVaultMarketSupplyShipmentResponseItems.ts';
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
	if (json == null) return json;
	return {
		'receivedUnits': json['receivedUnits'],
		'items': ((json['items'] as Array<any>).map(GetVaultMarketSupplyShipmentResponseItemsFromJSON)),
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
export function GetVaultMarketSupplyShipmentResponseToJSON(value?: GetVaultMarketSupplyShipmentResponse | null): any {
	if (value == null) return value;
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
