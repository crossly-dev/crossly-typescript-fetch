export interface GetVaultMarketHomeUnitResponseHome {
	slug: string;
	privacy: GetVaultMarketHomeUnitResponseHomePrivacyEnum;
	path: string;
}
export enum GetVaultMarketHomeUnitResponseHomePrivacyEnum {
	Open = 'open',
	Friends = 'friends',
	Locked = 'locked'
}
export function GetVaultMarketHomeUnitResponseHomeFromJSON(json: any): GetVaultMarketHomeUnitResponseHome {
	return GetVaultMarketHomeUnitResponseHomeFromJSONTyped(json, false);
}
export function GetVaultMarketHomeUnitResponseHomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHomeUnitResponseHome {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'privacy': json['privacy'],
		'path': json['path'],
	};
}
export function GetVaultMarketHomeUnitResponseHomeToJSON(value?: GetVaultMarketHomeUnitResponseHome | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'privacy': value.privacy,
		'path': value.path,
	};
}
