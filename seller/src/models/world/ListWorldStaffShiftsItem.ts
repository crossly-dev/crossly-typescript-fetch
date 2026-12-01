import { GetWorldWorkMineResponseDataShiftsPlace, GetWorldWorkMineResponseDataShiftsPlaceFromJSON, GetWorldWorkMineResponseDataShiftsPlaceToJSON } from './GetWorldWorkMineResponseDataShiftsPlace.ts';
import { GetWorldWorkMineResponseDataShiftsShift, GetWorldWorkMineResponseDataShiftsShiftFromJSON, GetWorldWorkMineResponseDataShiftsShiftToJSON } from './GetWorldWorkMineResponseDataShiftsShift.ts';
import { UserIdName, UserIdNameFromJSON, UserIdNameToJSON } from '../common/UserIdName.ts';
export interface ListWorldStaffShiftsItem {
	worker: UserIdName;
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
export function ListWorldStaffShiftsItemFromJSON(json: any): ListWorldStaffShiftsItem {
	return ListWorldStaffShiftsItemFromJSONTyped(json, false);
}
export function ListWorldStaffShiftsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffShiftsItem {
	if (json == null) return json;
	return {
		'worker': UserIdNameFromJSON(json['worker']),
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
export function ListWorldStaffShiftsItemToJSON(value?: ListWorldStaffShiftsItem | null): any {
	if (value == null) return value;
	return {
		'worker': UserIdNameToJSON(value.worker),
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
