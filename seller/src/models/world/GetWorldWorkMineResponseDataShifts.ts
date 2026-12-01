import { GetWorldWorkMineResponseDataShiftsPlace, GetWorldWorkMineResponseDataShiftsPlaceFromJSON, GetWorldWorkMineResponseDataShiftsPlaceToJSON } from './GetWorldWorkMineResponseDataShiftsPlace.ts';
import { GetWorldWorkMineResponseDataShiftsShift, GetWorldWorkMineResponseDataShiftsShiftFromJSON, GetWorldWorkMineResponseDataShiftsShiftToJSON } from './GetWorldWorkMineResponseDataShiftsShift.ts';
export interface GetWorldWorkMineResponseDataShifts {
	id: string;
	status: string;
	shift: GetWorldWorkMineResponseDataShiftsShift;
	place: GetWorldWorkMineResponseDataShiftsPlace;
	postingId?: string | null;
	employer: string;
	presentSeconds: number;
	checkedInAt?: string | null;
	checkedOutAt?: string | null;
	payCents?: number | null;
	paid: boolean;
	payFailure?: string | null;
}
export function GetWorldWorkMineResponseDataShiftsFromJSON(json: any): GetWorldWorkMineResponseDataShifts {
	return GetWorldWorkMineResponseDataShiftsFromJSONTyped(json, false);
}
export function GetWorldWorkMineResponseDataShiftsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWorkMineResponseDataShifts {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'shift': GetWorldWorkMineResponseDataShiftsShiftFromJSON(json['shift']),
		'place': GetWorldWorkMineResponseDataShiftsPlaceFromJSON(json['place']),
		'postingId': json['postingId'] ?? undefined,
		'employer': json['employer'],
		'presentSeconds': json['presentSeconds'],
		'checkedInAt': json['checkedInAt'] ?? undefined,
		'checkedOutAt': json['checkedOutAt'] ?? undefined,
		'payCents': json['payCents'] ?? undefined,
		'paid': json['paid'],
		'payFailure': json['payFailure'] ?? undefined,
	};
}
export function GetWorldWorkMineResponseDataShiftsToJSON(value?: GetWorldWorkMineResponseDataShifts | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'shift': GetWorldWorkMineResponseDataShiftsShiftToJSON(value.shift),
		'place': GetWorldWorkMineResponseDataShiftsPlaceToJSON(value.place),
		'postingId': value.postingId,
		'employer': value.employer,
		'presentSeconds': value.presentSeconds,
		'checkedInAt': value.checkedInAt,
		'checkedOutAt': value.checkedOutAt,
		'payCents': value.payCents,
		'paid': value.paid,
		'payFailure': value.payFailure,
	};
}
