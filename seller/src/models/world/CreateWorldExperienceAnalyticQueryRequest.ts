export interface CreateWorldExperienceAnalyticQueryRequest {
	name: string;
	from?: string;
	to?: string;
	agg?: CreateWorldExperienceAnalyticQueryRequestAggEnum;
	groupBy?: string;
	interval?: CreateWorldExperienceAnalyticQueryRequestIntervalEnum;
}
export enum CreateWorldExperienceAnalyticQueryRequestAggEnum {
	Count = 'count',
	Players = 'players',
	Sum = 'sum',
	Avg = 'avg'
}/**
*/
export enum CreateWorldExperienceAnalyticQueryRequestIntervalEnum {
	Day = 'day',
	Hour = 'hour'
}
export function CreateWorldExperienceAnalyticQueryRequestFromJSON(json: any): CreateWorldExperienceAnalyticQueryRequest {
	return CreateWorldExperienceAnalyticQueryRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceAnalyticQueryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'from': json['from'] ?? undefined,
		'to': json['to'] ?? undefined,
		'agg': json['agg'] ?? undefined,
		'groupBy': json['groupBy'] ?? undefined,
		'interval': json['interval'] ?? undefined,
	};
}
export function CreateWorldExperienceAnalyticQueryRequestToJSON(value?: CreateWorldExperienceAnalyticQueryRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'from': value.from,
		'to': value.to,
		'agg': value.agg,
		'groupBy': value.groupBy,
		'interval': value.interval,
	};
}
