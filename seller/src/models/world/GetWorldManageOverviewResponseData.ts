import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageOverviewResponseDataConventions,
  GetWorldManageOverviewResponseDataConventionsFromJSON,
  GetWorldManageOverviewResponseDataConventionsFromJSONTyped,
  GetWorldManageOverviewResponseDataConventionsToJSON,
} from './GetWorldManageOverviewResponseDataConventions.ts';
import {
  GetWorldManageOverviewResponseDataMoney,
  GetWorldManageOverviewResponseDataMoneyFromJSON,
  GetWorldManageOverviewResponseDataMoneyFromJSONTyped,
  GetWorldManageOverviewResponseDataMoneyToJSON,
} from './GetWorldManageOverviewResponseDataMoney.ts';
import {
  GetWorldManageOverviewResponseDataProperty,
  GetWorldManageOverviewResponseDataPropertyFromJSON,
  GetWorldManageOverviewResponseDataPropertyFromJSONTyped,
  GetWorldManageOverviewResponseDataPropertyToJSON,
} from './GetWorldManageOverviewResponseDataProperty.ts';
import {
  GetWorldManageOverviewResponseDataShop,
  GetWorldManageOverviewResponseDataShopFromJSON,
  GetWorldManageOverviewResponseDataShopFromJSONTyped,
  GetWorldManageOverviewResponseDataShopToJSON,
} from './GetWorldManageOverviewResponseDataShop.ts';
import {
  GetWorldManageOverviewResponseDataStaff,
  GetWorldManageOverviewResponseDataStaffFromJSON,
  GetWorldManageOverviewResponseDataStaffFromJSONTyped,
  GetWorldManageOverviewResponseDataStaffToJSON,
} from './GetWorldManageOverviewResponseDataStaff.ts';
import {
  GetWorldManageOverviewResponseDataStalls,
  GetWorldManageOverviewResponseDataStallsFromJSON,
  GetWorldManageOverviewResponseDataStallsFromJSONTyped,
  GetWorldManageOverviewResponseDataStallsToJSON,
} from './GetWorldManageOverviewResponseDataStalls.ts';
import {
  GetWorldManageOverviewResponseDataVisitors,
  GetWorldManageOverviewResponseDataVisitorsFromJSON,
  GetWorldManageOverviewResponseDataVisitorsFromJSONTyped,
  GetWorldManageOverviewResponseDataVisitorsToJSON,
} from './GetWorldManageOverviewResponseDataVisitors.ts';

export interface GetWorldManageOverviewResponseData {
  shop?: GetWorldManageOverviewResponseDataShop | null;
  property: GetWorldManageOverviewResponseDataProperty;
  staff: GetWorldManageOverviewResponseDataStaff;
  conventions: GetWorldManageOverviewResponseDataConventions;
  stalls: GetWorldManageOverviewResponseDataStalls;
  visitors?: GetWorldManageOverviewResponseDataVisitors | null;
  money: GetWorldManageOverviewResponseDataMoney;
}

export function GetWorldManageOverviewResponseDataFromJSON(json: any): GetWorldManageOverviewResponseData {
  return GetWorldManageOverviewResponseDataFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shop': !exists(json, 'shop') ? undefined : GetWorldManageOverviewResponseDataShopFromJSON(json['shop']),
    'property': GetWorldManageOverviewResponseDataPropertyFromJSON(json['property']),
    'staff': GetWorldManageOverviewResponseDataStaffFromJSON(json['staff']),
    'conventions': GetWorldManageOverviewResponseDataConventionsFromJSON(json['conventions']),
    'stalls': GetWorldManageOverviewResponseDataStallsFromJSON(json['stalls']),
    'visitors': !exists(json, 'visitors') ? undefined : GetWorldManageOverviewResponseDataVisitorsFromJSON(json['visitors']),
    'money': GetWorldManageOverviewResponseDataMoneyFromJSON(json['money']),
  };
}

export function GetWorldManageOverviewResponseDataToJSON(value?: GetWorldManageOverviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shop': GetWorldManageOverviewResponseDataShopToJSON(value.shop),
    'property': GetWorldManageOverviewResponseDataPropertyToJSON(value.property),
    'staff': GetWorldManageOverviewResponseDataStaffToJSON(value.staff),
    'conventions': GetWorldManageOverviewResponseDataConventionsToJSON(value.conventions),
    'stalls': GetWorldManageOverviewResponseDataStallsToJSON(value.stalls),
    'visitors': GetWorldManageOverviewResponseDataVisitorsToJSON(value.visitors),
    'money': GetWorldManageOverviewResponseDataMoneyToJSON(value.money),
  };
}

