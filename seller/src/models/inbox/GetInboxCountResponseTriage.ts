/**
 * Team triage (feature inbox-assign-snooze-sla): threads assigned to the caller and waiting on a reply, every
 * thread assigned to them (the Assigned to me tab), and threads snoozed until later (the Snoozed tab).
 */
export interface GetInboxCountResponseTriage {
	mineNeedsReply: number;
	mine: number;
	snoozed: number;
}
export function GetInboxCountResponseTriageFromJSON(json: any): GetInboxCountResponseTriage {
	return GetInboxCountResponseTriageFromJSONTyped(json, false);
}
export function GetInboxCountResponseTriageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxCountResponseTriage {
	if (json == null) return json;
	return {
		'mineNeedsReply': json['mineNeedsReply'],
		'mine': json['mine'],
		'snoozed': json['snoozed'],
	};
}
export function GetInboxCountResponseTriageToJSON(value?: GetInboxCountResponseTriage | null): any {
	if (value == null) return value;
	return {
		'mineNeedsReply': value.mineNeedsReply,
		'mine': value.mine,
		'snoozed': value.snoozed,
	};
}
