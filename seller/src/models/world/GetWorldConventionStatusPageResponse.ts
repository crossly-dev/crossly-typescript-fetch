import { GetWorldConventionStatusPageResponseAttendance, GetWorldConventionStatusPageResponseAttendanceFromJSON, GetWorldConventionStatusPageResponseAttendanceToJSON } from './GetWorldConventionStatusPageResponseAttendance.ts';
import { GetWorldConventionStatusPageResponseBooths, GetWorldConventionStatusPageResponseBoothsFromJSON, GetWorldConventionStatusPageResponseBoothsToJSON } from './GetWorldConventionStatusPageResponseBooths.ts';
import { GetWorldConventionStatusPageResponseMoney, GetWorldConventionStatusPageResponseMoneyFromJSON, GetWorldConventionStatusPageResponseMoneyToJSON } from './GetWorldConventionStatusPageResponseMoney.ts';
import { GetWorldConventionStatusPageResponseSales, GetWorldConventionStatusPageResponseSalesFromJSON, GetWorldConventionStatusPageResponseSalesToJSON } from './GetWorldConventionStatusPageResponseSales.ts';
import { GetWorldConventionStatusPageResponseSellers, GetWorldConventionStatusPageResponseSellersFromJSON, GetWorldConventionStatusPageResponseSellersToJSON } from './GetWorldConventionStatusPageResponseSellers.ts';
export interface GetWorldConventionStatusPageResponse {
	conventionId: string;
	status: string;
	sellers: GetWorldConventionStatusPageResponseSellers;
	booths: Array<GetWorldConventionStatusPageResponseBooths>;
	attendance: GetWorldConventionStatusPageResponseAttendance;
	sales: GetWorldConventionStatusPageResponseSales;
	money: GetWorldConventionStatusPageResponseMoney;
}
export function GetWorldConventionStatusPageResponseFromJSON(json: any): GetWorldConventionStatusPageResponse {
	return GetWorldConventionStatusPageResponseFromJSONTyped(json, false);
}
export function GetWorldConventionStatusPageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionStatusPageResponse {
	if (json == null) return json;
	return {
		'conventionId': json['conventionId'],
		'status': json['status'],
		'sellers': GetWorldConventionStatusPageResponseSellersFromJSON(json['sellers']),
		'booths': ((json['booths'] as Array<any>).map(GetWorldConventionStatusPageResponseBoothsFromJSON)),
		'attendance': GetWorldConventionStatusPageResponseAttendanceFromJSON(json['attendance']),
		'sales': GetWorldConventionStatusPageResponseSalesFromJSON(json['sales']),
		'money': GetWorldConventionStatusPageResponseMoneyFromJSON(json['money']),
	};
}
export function GetWorldConventionStatusPageResponseToJSON(value?: GetWorldConventionStatusPageResponse | null): any {
	if (value == null) return value;
	return {
		'conventionId': value.conventionId,
		'status': value.status,
		'sellers': GetWorldConventionStatusPageResponseSellersToJSON(value.sellers),
		'booths': ((value.booths as Array<any>).map(GetWorldConventionStatusPageResponseBoothsToJSON)),
		'attendance': GetWorldConventionStatusPageResponseAttendanceToJSON(value.attendance),
		'sales': GetWorldConventionStatusPageResponseSalesToJSON(value.sales),
		'money': GetWorldConventionStatusPageResponseMoneyToJSON(value.money),
	};
}
