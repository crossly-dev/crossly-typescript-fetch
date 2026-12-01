import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionStatusPageResponseAttendance,
  GetWorldConventionStatusPageResponseAttendanceFromJSON,
  GetWorldConventionStatusPageResponseAttendanceFromJSONTyped,
  GetWorldConventionStatusPageResponseAttendanceToJSON,
} from './GetWorldConventionStatusPageResponseAttendance.ts';
import {
  GetWorldConventionStatusPageResponseBooths,
  GetWorldConventionStatusPageResponseBoothsFromJSON,
  GetWorldConventionStatusPageResponseBoothsFromJSONTyped,
  GetWorldConventionStatusPageResponseBoothsToJSON,
} from './GetWorldConventionStatusPageResponseBooths.ts';
import {
  GetWorldConventionStatusPageResponseMoney,
  GetWorldConventionStatusPageResponseMoneyFromJSON,
  GetWorldConventionStatusPageResponseMoneyFromJSONTyped,
  GetWorldConventionStatusPageResponseMoneyToJSON,
} from './GetWorldConventionStatusPageResponseMoney.ts';
import {
  GetWorldConventionStatusPageResponseSales,
  GetWorldConventionStatusPageResponseSalesFromJSON,
  GetWorldConventionStatusPageResponseSalesFromJSONTyped,
  GetWorldConventionStatusPageResponseSalesToJSON,
} from './GetWorldConventionStatusPageResponseSales.ts';
import {
  GetWorldConventionStatusPageResponseSellers,
  GetWorldConventionStatusPageResponseSellersFromJSON,
  GetWorldConventionStatusPageResponseSellersFromJSONTyped,
  GetWorldConventionStatusPageResponseSellersToJSON,
} from './GetWorldConventionStatusPageResponseSellers.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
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
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

