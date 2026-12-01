export interface CreateVaultMarketSupplySendInResponseOneOfPartner {
	id: string;
	shopName: string;
	address?: { [key: string]: any; } | null;
	hours?: { [key: string]: any; } | null;
}
export function CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSON(json: any): CreateVaultMarketSupplySendInResponseOneOfPartner {
	return CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSONTyped(json, false);
}
export function CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInResponseOneOfPartner {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shopName': json['shopName'],
		'address': json['address'] ?? undefined,
		'hours': json['hours'] ?? undefined,
	};
}
export function CreateVaultMarketSupplySendInResponseOneOfPartnerToJSON(value?: CreateVaultMarketSupplySendInResponseOneOfPartner | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shopName': value.shopName,
		'address': value.address,
		'hours': value.hours,
	};
}
