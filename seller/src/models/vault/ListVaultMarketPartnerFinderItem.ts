export interface ListVaultMarketPartnerFinderItem {
	id: string;
	shopName: string;
	address?: { [key: string]: any; } | null;
	postalCode?: string | null;
	website?: string | null;
	hours?: { [key: string]: any; } | null;
	services: Array<string>;
	closeness: number;
}
export function ListVaultMarketPartnerFinderItemFromJSON(json: any): ListVaultMarketPartnerFinderItem {
	return ListVaultMarketPartnerFinderItemFromJSONTyped(json, false);
}
export function ListVaultMarketPartnerFinderItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPartnerFinderItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shopName': json['shopName'],
		'address': json['address'] ?? undefined,
		'postalCode': json['postalCode'] ?? undefined,
		'website': json['website'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'services': json['services'],
		'closeness': json['closeness'],
	};
}
export function ListVaultMarketPartnerFinderItemToJSON(value?: ListVaultMarketPartnerFinderItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shopName': value.shopName,
		'address': value.address,
		'postalCode': value.postalCode,
		'website': value.website,
		'hours': value.hours,
		'services': value.services,
		'closeness': value.closeness,
	};
}
