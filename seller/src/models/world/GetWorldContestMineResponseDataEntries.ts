import { exists } from '../../runtime.ts';
export interface GetWorldContestMineResponseDataEntries {
	id: string;
	createdAt: Date;
	userId: string;
	attempts: number;
	stripePaymentIntentId?: string | null;
	contestId: string;
	bestScore?: number | null;
	bestAt?: Date | null;
	paymentState: GetWorldContestMineResponseDataEntriesPaymentStateEnum;
}
export enum GetWorldContestMineResponseDataEntriesPaymentStateEnum {
	Pending = 'pending',
	None = 'none',
	Failed = 'failed',
	Refunded = 'refunded',
	Paid = 'paid'
}
export function GetWorldContestMineResponseDataEntriesFromJSON(json: any): GetWorldContestMineResponseDataEntries {
	return GetWorldContestMineResponseDataEntriesFromJSONTyped(json, false);
}
export function GetWorldContestMineResponseDataEntriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponseDataEntries {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'attempts': json['attempts'],
		'stripePaymentIntentId': json['stripePaymentIntentId'] ?? undefined,
		'contestId': json['contestId'],
		'bestScore': json['bestScore'] ?? undefined,
		'bestAt': !exists(json, 'bestAt') ? undefined : (json['bestAt'] === null ? null : new Date(json['bestAt'])),
		'paymentState': json['paymentState'],
	};
}
export function GetWorldContestMineResponseDataEntriesToJSON(value?: GetWorldContestMineResponseDataEntries | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'attempts': value.attempts,
		'stripePaymentIntentId': value.stripePaymentIntentId,
		'contestId': value.contestId,
		'bestScore': value.bestScore,
		'bestAt': value.bestAt === undefined ? undefined : (value.bestAt === null ? null : value.bestAt.toISOString()),
		'paymentState': value.paymentState,
	};
}
