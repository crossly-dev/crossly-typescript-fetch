import { exists } from '../../runtime.ts';
import { GetWorldManageOverviewResponseDataVisitors, GetWorldManageOverviewResponseDataVisitorsFromJSON, GetWorldManageOverviewResponseDataVisitorsToJSON } from './GetWorldManageOverviewResponseDataVisitors.ts';
import { GetWorldManageVisitorResponseDataDaily, GetWorldManageVisitorResponseDataDailyFromJSON, GetWorldManageVisitorResponseDataDailyToJSON } from './GetWorldManageVisitorResponseDataDaily.ts';
import { GetWorldManageVisitorResponseDataShop, GetWorldManageVisitorResponseDataShopFromJSON, GetWorldManageVisitorResponseDataShopToJSON } from './GetWorldManageVisitorResponseDataShop.ts';
import { GetWorldManageVisitorResponseDataTopItems, GetWorldManageVisitorResponseDataTopItemsFromJSON, GetWorldManageVisitorResponseDataTopItemsToJSON } from './GetWorldManageVisitorResponseDataTopItems.ts';
import { GetWorldManageVisitorResponseDataWants, GetWorldManageVisitorResponseDataWantsFromJSON, GetWorldManageVisitorResponseDataWantsToJSON } from './GetWorldManageVisitorResponseDataWants.ts';
export interface GetWorldManageVisitorResponseData {
	days: number;
	shop?: GetWorldManageVisitorResponseDataShop | null;
	funnel?: GetWorldManageOverviewResponseDataVisitors | null;
	daily: Array<GetWorldManageVisitorResponseDataDaily>;
	topItems: Array<GetWorldManageVisitorResponseDataTopItems>;
	wants: Array<GetWorldManageVisitorResponseDataWants>;
}
export function GetWorldManageVisitorResponseDataFromJSON(json: any): GetWorldManageVisitorResponseData {
	return GetWorldManageVisitorResponseDataFromJSONTyped(json, false);
}
export function GetWorldManageVisitorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseData {
	if (json == null) return json;
	return {
		'days': json['days'],
		'shop': !exists(json, 'shop') ? undefined : GetWorldManageVisitorResponseDataShopFromJSON(json['shop']),
		'funnel': !exists(json, 'funnel') ? undefined : GetWorldManageOverviewResponseDataVisitorsFromJSON(json['funnel']),
		'daily': ((json['daily'] as Array<any>).map(GetWorldManageVisitorResponseDataDailyFromJSON)),
		'topItems': ((json['topItems'] as Array<any>).map(GetWorldManageVisitorResponseDataTopItemsFromJSON)),
		'wants': ((json['wants'] as Array<any>).map(GetWorldManageVisitorResponseDataWantsFromJSON)),
	};
}
export function GetWorldManageVisitorResponseDataToJSON(value?: GetWorldManageVisitorResponseData | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'shop': GetWorldManageVisitorResponseDataShopToJSON(value.shop),
		'funnel': GetWorldManageOverviewResponseDataVisitorsToJSON(value.funnel),
		'daily': ((value.daily as Array<any>).map(GetWorldManageVisitorResponseDataDailyToJSON)),
		'topItems': ((value.topItems as Array<any>).map(GetWorldManageVisitorResponseDataTopItemsToJSON)),
		'wants': ((value.wants as Array<any>).map(GetWorldManageVisitorResponseDataWantsToJSON)),
	};
}
