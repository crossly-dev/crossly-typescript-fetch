export interface GetWorldContestMineResponseDataPrizes {
	id: string;
	ref?: string | null;
	createdAt: Date;
	userId: string;
	status: GetWorldContestMineResponseDataPrizesStatusEnum;
	kind: string;
	amount: number;
	note?: string | null;
	place: number;
	contestId: string;
}
export enum GetWorldContestMineResponseDataPrizesStatusEnum {
	Failed = 'failed',
	Granted = 'granted',
	OwedCbx = 'owed_cbx',
	OwedCosm = 'owed_cosm',
	OwedItem = 'owed_item',
	OwedPin = 'owed_pin'
}
export function GetWorldContestMineResponseDataPrizesFromJSON(json: any): GetWorldContestMineResponseDataPrizes {
	return GetWorldContestMineResponseDataPrizesFromJSONTyped(json, false);
}
export function GetWorldContestMineResponseDataPrizesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldContestMineResponseDataPrizes {
	if (json == null) return json;
	return {
		'id': json['id'],
		'ref': json['ref'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'status': json['status'],
		'kind': json['kind'],
		'amount': json['amount'],
		'note': json['note'] ?? undefined,
		'place': json['place'],
		'contestId': json['contestId'],
	};
}
export function GetWorldContestMineResponseDataPrizesToJSON(value?: GetWorldContestMineResponseDataPrizes | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'ref': value.ref,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'status': value.status,
		'kind': value.kind,
		'amount': value.amount,
		'note': value.note,
		'place': value.place,
		'contestId': value.contestId,
	};
}
