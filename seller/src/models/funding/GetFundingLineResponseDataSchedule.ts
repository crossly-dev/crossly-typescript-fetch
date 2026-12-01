export interface GetFundingLineResponseDataSchedule {
	movementId: string;
	kind: GetFundingLineResponseDataScheduleKindEnum;
	amountCents: number;
	remainingCents: number;
	createdAt: string;
	dueAt: string;
	memo?: string | null;
}
export enum GetFundingLineResponseDataScheduleKindEnum {
	Interest = 'interest',
	Draw = 'draw'
}
export function GetFundingLineResponseDataScheduleFromJSON(json: any): GetFundingLineResponseDataSchedule {
	return GetFundingLineResponseDataScheduleFromJSONTyped(json, false);
}
export function GetFundingLineResponseDataScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataSchedule {
	if (json == null) return json;
	return {
		'movementId': json['movementId'],
		'kind': json['kind'],
		'amountCents': json['amountCents'],
		'remainingCents': json['remainingCents'],
		'createdAt': json['createdAt'],
		'dueAt': json['dueAt'],
		'memo': json['memo'] ?? undefined,
	};
}
export function GetFundingLineResponseDataScheduleToJSON(value?: GetFundingLineResponseDataSchedule | null): any {
	if (value == null) return value;
	return {
		'movementId': value.movementId,
		'kind': value.kind,
		'amountCents': value.amountCents,
		'remainingCents': value.remainingCents,
		'createdAt': value.createdAt,
		'dueAt': value.dueAt,
		'memo': value.memo,
	};
}
