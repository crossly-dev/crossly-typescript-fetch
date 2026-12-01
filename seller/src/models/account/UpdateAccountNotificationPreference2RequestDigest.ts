export interface UpdateAccountNotificationPreference2RequestDigest {
	mode: UpdateAccountNotificationPreference2RequestDigestModeEnum;
	/** 0–23, the local hour it goes out. */
	hour: number;
	tz: string;
	/** The groups that wait for the digest. */
	groups: Array<string>;
	/** 0 = Sunday … 6 = Saturday: the day a weekly digest goes out. */
	weekday?: number;
}
export enum UpdateAccountNotificationPreference2RequestDigestModeEnum {
	Off = 'off',
	Daily = 'daily',
	Weekly = 'weekly'
}
export function UpdateAccountNotificationPreference2RequestDigestFromJSON(json: any): UpdateAccountNotificationPreference2RequestDigest {
	return UpdateAccountNotificationPreference2RequestDigestFromJSONTyped(json, false);
}
export function UpdateAccountNotificationPreference2RequestDigestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAccountNotificationPreference2RequestDigest {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'hour': json['hour'],
		'tz': json['tz'],
		'groups': json['groups'],
		'weekday': json['weekday'] ?? undefined,
	};
}
export function UpdateAccountNotificationPreference2RequestDigestToJSON(value?: UpdateAccountNotificationPreference2RequestDigest | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'hour': value.hour,
		'tz': value.tz,
		'groups': value.groups,
		'weekday': value.weekday,
	};
}
