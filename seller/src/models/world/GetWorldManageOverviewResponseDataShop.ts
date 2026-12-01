import { GetWorldManageOverviewResponseDataShopAddresses, GetWorldManageOverviewResponseDataShopAddressesFromJSON, GetWorldManageOverviewResponseDataShopAddressesToJSON } from './GetWorldManageOverviewResponseDataShopAddresses.ts';
export interface GetWorldManageOverviewResponseDataShop {
	sceneId: string;
	name: string;
	visibility: string;
	publicSlug?: string | null;
	addresses: Array<GetWorldManageOverviewResponseDataShopAddresses>;
}
export function GetWorldManageOverviewResponseDataShopFromJSON(json: any): GetWorldManageOverviewResponseDataShop {
	return GetWorldManageOverviewResponseDataShopFromJSONTyped(json, false);
}
export function GetWorldManageOverviewResponseDataShopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataShop {
	if (json == null) return json;
	return {
		'sceneId': json['sceneId'],
		'name': json['name'],
		'visibility': json['visibility'],
		'publicSlug': json['publicSlug'] ?? undefined,
		'addresses': ((json['addresses'] as Array<any>).map(GetWorldManageOverviewResponseDataShopAddressesFromJSON)),
	};
}
export function GetWorldManageOverviewResponseDataShopToJSON(value?: GetWorldManageOverviewResponseDataShop | null): any {
	if (value == null) return value;
	return {
		'sceneId': value.sceneId,
		'name': value.name,
		'visibility': value.visibility,
		'publicSlug': value.publicSlug,
		'addresses': ((value.addresses as Array<any>).map(GetWorldManageOverviewResponseDataShopAddressesToJSON)),
	};
}
