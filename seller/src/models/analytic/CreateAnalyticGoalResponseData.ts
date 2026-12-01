export interface CreateAnalyticGoalResponseData {
	id: string;
	/** The store the goal belongs to; null before the seller has a store (it becomes the default store's). */
	storefrontId?: string | null;
	metric: CreateAnalyticGoalResponseDataMetricEnum;
	period: CreateAnalyticGoalResponseDataPeriodEnum;
	/** In the metric's unit: cents, a count, or a fraction 0-1 for sell_through. */
	targetValue: number;
	/** The goal counts from this date; it repeats every period after. */
	startsOn: string;
	/** The IANA zone the periods are cut in (the seller's zone when the goal was set). */
	tz: string;
	active: boolean;
	createdBy?: string | null;
	createdAt: string;
	updatedAt: string;
}
export enum CreateAnalyticGoalResponseDataMetricEnum {
	ListingsCreated = 'listings_created',
	Profit = 'profit',
	Revenue = 'revenue',
	UnitsSold = 'units_sold',
	SellThrough = 'sell_through'
}/**
*/
export enum CreateAnalyticGoalResponseDataPeriodEnum {
	Week = 'week',
	Month = 'month',
	Quarter = 'quarter',
	Year = 'year'
}
export function CreateAnalyticGoalResponseDataFromJSON(json: any): CreateAnalyticGoalResponseData {
	return CreateAnalyticGoalResponseDataFromJSONTyped(json, false);
}
export function CreateAnalyticGoalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticGoalResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'metric': json['metric'],
		'period': json['period'],
		'targetValue': json['targetValue'],
		'startsOn': json['startsOn'],
		'tz': json['tz'],
		'active': json['active'],
		'createdBy': json['createdBy'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateAnalyticGoalResponseDataToJSON(value?: CreateAnalyticGoalResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'storefrontId': value.storefrontId,
		'metric': value.metric,
		'period': value.period,
		'targetValue': value.targetValue,
		'startsOn': value.startsOn,
		'tz': value.tz,
		'active': value.active,
		'createdBy': value.createdBy,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
