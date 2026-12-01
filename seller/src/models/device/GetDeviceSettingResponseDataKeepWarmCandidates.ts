export interface GetDeviceSettingResponseDataKeepWarmCandidates {
	accountId: string;
	platform: string;
	/** The handle the seller recognises it by, when we know it. */
	label?: string | null;
	status: string;
}
export function GetDeviceSettingResponseDataKeepWarmCandidatesFromJSON(json: any): GetDeviceSettingResponseDataKeepWarmCandidates {
	return GetDeviceSettingResponseDataKeepWarmCandidatesFromJSONTyped(json, false);
}
export function GetDeviceSettingResponseDataKeepWarmCandidatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceSettingResponseDataKeepWarmCandidates {
	if (json == null) return json;
	return {
		'accountId': json['accountId'],
		'platform': json['platform'],
		'label': json['label'] ?? undefined,
		'status': json['status'],
	};
}
export function GetDeviceSettingResponseDataKeepWarmCandidatesToJSON(value?: GetDeviceSettingResponseDataKeepWarmCandidates | null): any {
	if (value == null) return value;
	return {
		'accountId': value.accountId,
		'platform': value.platform,
		'label': value.label,
		'status': value.status,
	};
}
