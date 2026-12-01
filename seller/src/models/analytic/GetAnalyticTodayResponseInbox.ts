export interface GetAnalyticTodayResponseInbox {
	/** Unread conversations + unopened offers — the Unread tab's rows (services/inbox/attention.ts). */
	unread: number;
	/** Threads and offers waiting on the seller — the Needs reply tab's rows. */
	awaitingReply: number;
	/** Median hours from a buyer's question to the seller's reply, last 90 days; null below MIN_ANSWERED. */
	medianResponseHours?: number | null;
	/** Questions answered in the window (the median's sample). */
	answered: number;
}
export function GetAnalyticTodayResponseInboxFromJSON(json: any): GetAnalyticTodayResponseInbox {
	return GetAnalyticTodayResponseInboxFromJSONTyped(json, false);
}
export function GetAnalyticTodayResponseInboxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTodayResponseInbox {
	if (json == null) return json;
	return {
		'unread': json['unread'],
		'awaitingReply': json['awaitingReply'],
		'medianResponseHours': json['medianResponseHours'] ?? undefined,
		'answered': json['answered'],
	};
}
export function GetAnalyticTodayResponseInboxToJSON(value?: GetAnalyticTodayResponseInbox | null): any {
	if (value == null) return value;
	return {
		'unread': value.unread,
		'awaitingReply': value.awaitingReply,
		'medianResponseHours': value.medianResponseHours,
		'answered': value.answered,
	};
}
