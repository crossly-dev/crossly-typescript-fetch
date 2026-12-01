export interface CreateWorldAttendantTestChatResponseDataReply {
	act: CreateWorldAttendantTestChatResponseDataReplyActEnum;
	line: string;
	itemId?: string | null;
	/** An offer: the quoted price, never below the allowed floor. */
	quoteCents?: number | null;
	/** A hold: minutes, capped at the allowed hold. */
	holdMinutes?: number | null;
	/** Hand off to a human (the seller is notified). */
	handoff?: boolean | null;
	/** What the usage log records. */
	logged: CreateWorldAttendantTestChatResponseDataReplyLoggedEnum;
}
export enum CreateWorldAttendantTestChatResponseDataReplyActEnum {
	Offer = 'offer',
	Point = 'point',
	Idle = 'idle',
	Say = 'say',
	Approach = 'approach'
}/**
*/
export enum CreateWorldAttendantTestChatResponseDataReplyLoggedEnum {
	Offer = 'offer',
	Answer = 'answer',
	Idle = 'idle',
	Handoff = 'handoff',
	Hold = 'hold'
}
export function CreateWorldAttendantTestChatResponseDataReplyFromJSON(json: any): CreateWorldAttendantTestChatResponseDataReply {
	return CreateWorldAttendantTestChatResponseDataReplyFromJSONTyped(json, false);
}
export function CreateWorldAttendantTestChatResponseDataReplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldAttendantTestChatResponseDataReply {
	if (json == null) return json;
	return {
		'act': json['act'],
		'line': json['line'],
		'itemId': json['itemId'] ?? undefined,
		'quoteCents': json['quoteCents'] ?? undefined,
		'holdMinutes': json['holdMinutes'] ?? undefined,
		'handoff': json['handoff'] ?? undefined,
		'logged': json['logged'],
	};
}
export function CreateWorldAttendantTestChatResponseDataReplyToJSON(value?: CreateWorldAttendantTestChatResponseDataReply | null): any {
	if (value == null) return value;
	return {
		'act': value.act,
		'line': value.line,
		'itemId': value.itemId,
		'quoteCents': value.quoteCents,
		'holdMinutes': value.holdMinutes,
		'handoff': value.handoff,
		'logged': value.logged,
	};
}
