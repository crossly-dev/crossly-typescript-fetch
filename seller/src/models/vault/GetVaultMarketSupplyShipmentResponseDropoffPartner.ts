export interface GetVaultMarketSupplyShipmentResponseDropoffPartner {
	id: string;
	shopName?: string | null;
}
export function GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSON(json: any): GetVaultMarketSupplyShipmentResponseDropoffPartner {
	return GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyShipmentResponseDropoffPartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyShipmentResponseDropoffPartner {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shopName': json['shopName'] ?? undefined,
	};
}
export function GetVaultMarketSupplyShipmentResponseDropoffPartnerToJSON(value?: GetVaultMarketSupplyShipmentResponseDropoffPartner | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shopName': value.shopName,
	};
}
