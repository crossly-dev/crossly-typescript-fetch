export interface GetVaultMarketShareSeryPerkResponseBadge {
	pin: string;
	alias: string;
	text: string;
}
export function GetVaultMarketShareSeryPerkResponseBadgeFromJSON(json: any): GetVaultMarketShareSeryPerkResponseBadge {
	return GetVaultMarketShareSeryPerkResponseBadgeFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryPerkResponseBadgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryPerkResponseBadge {
	if (json == null) return json;
	return {
		'pin': json['pin'],
		'alias': json['alias'],
		'text': json['text'],
	};
}
export function GetVaultMarketShareSeryPerkResponseBadgeToJSON(value?: GetVaultMarketShareSeryPerkResponseBadge | null): any {
	if (value == null) return value;
	return {
		'pin': value.pin,
		'alias': value.alias,
		'text': value.text,
	};
}
