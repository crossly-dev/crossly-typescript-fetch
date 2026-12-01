export interface GetVaultMarketAlertPrefResponseChannels {
	key: GetVaultMarketAlertPrefResponseChannelsKeyEnum;
	label: string;
	hint: string;
	ready: boolean;
	note?: string | null;
}
export enum GetVaultMarketAlertPrefResponseChannelsKeyEnum {
	Email = 'email',
	Push = 'push',
	Telegram = 'telegram',
	Webhook = 'webhook',
	Terminal = 'terminal'
}
export function GetVaultMarketAlertPrefResponseChannelsFromJSON(json: any): GetVaultMarketAlertPrefResponseChannels {
	return GetVaultMarketAlertPrefResponseChannelsFromJSONTyped(json, false);
}
export function GetVaultMarketAlertPrefResponseChannelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseChannels {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'hint': json['hint'],
		'ready': json['ready'],
		'note': json['note'] ?? undefined,
	};
}
export function GetVaultMarketAlertPrefResponseChannelsToJSON(value?: GetVaultMarketAlertPrefResponseChannels | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'hint': value.hint,
		'ready': value.ready,
		'note': value.note,
	};
}
