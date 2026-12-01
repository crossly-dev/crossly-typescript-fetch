/** null = no quiet hours. */
export interface UpdateAccountNotificationPreference2RequestQuietHours {
	/** "HH:MM", 24-hour. */
	start: string;
	/** "HH:MM", 24-hour; before `start` = the quiet hours run past midnight. */
	end: string;
	/** IANA time zone ("America/New_York"). */
	tz: string;
	/** Groups that still reach you during quiet hours. */
	allowUrgent?: Array<string>;
}
export function UpdateAccountNotificationPreference2RequestQuietHoursFromJSON(json: any): UpdateAccountNotificationPreference2RequestQuietHours {
	return UpdateAccountNotificationPreference2RequestQuietHoursFromJSONTyped(json, false);
}
export function UpdateAccountNotificationPreference2RequestQuietHoursFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAccountNotificationPreference2RequestQuietHours {
	if (json == null) return json;
	return {
		'start': json['start'],
		'end': json['end'],
		'tz': json['tz'],
		'allowUrgent': json['allowUrgent'] ?? undefined,
	};
}
export function UpdateAccountNotificationPreference2RequestQuietHoursToJSON(value?: UpdateAccountNotificationPreference2RequestQuietHours | null): any {
	if (value == null) return value;
	return {
		'start': value.start,
		'end': value.end,
		'tz': value.tz,
		'allowUrgent': value.allowUrgent,
	};
}
