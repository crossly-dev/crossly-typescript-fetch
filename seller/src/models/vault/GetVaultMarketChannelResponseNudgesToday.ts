export interface GetVaultMarketChannelResponseNudgesToday {
	push: number;
	telegram: number;
}
export function GetVaultMarketChannelResponseNudgesTodayFromJSON(json: any): GetVaultMarketChannelResponseNudgesToday {
	return GetVaultMarketChannelResponseNudgesTodayFromJSONTyped(json, false);
}
export function GetVaultMarketChannelResponseNudgesTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketChannelResponseNudgesToday {
	if (json == null) return json;
	return {
		'push': json['push'],
		'telegram': json['telegram'],
	};
}
export function GetVaultMarketChannelResponseNudgesTodayToJSON(value?: GetVaultMarketChannelResponseNudgesToday | null): any {
	if (value == null) return value;
	return {
		'push': value.push,
		'telegram': value.telegram,
	};
}
