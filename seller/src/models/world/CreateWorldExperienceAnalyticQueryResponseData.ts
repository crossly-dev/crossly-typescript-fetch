import { CreateListingTagRenameRequest, CreateListingTagRenameRequestFromJSON, CreateListingTagRenameRequestToJSON } from '../listing/CreateListingTagRenameRequest.ts';
import { CreateWorldExperienceAnalyticQueryResponseDataSeries, CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSON, CreateWorldExperienceAnalyticQueryResponseDataSeriesToJSON } from './CreateWorldExperienceAnalyticQueryResponseDataSeries.ts';
export interface CreateWorldExperienceAnalyticQueryResponseData {
	range: CreateListingTagRenameRequest;
	name: string;
	agg: CreateWorldExperienceAnalyticQueryResponseDataAggEnum;
	interval: string;
	groupBy?: string | null;
	series: Array<CreateWorldExperienceAnalyticQueryResponseDataSeries>;
}
export enum CreateWorldExperienceAnalyticQueryResponseDataAggEnum {
	Count = 'count',
	Players = 'players',
	Sum = 'sum',
	Avg = 'avg'
}
export function CreateWorldExperienceAnalyticQueryResponseDataFromJSON(json: any): CreateWorldExperienceAnalyticQueryResponseData {
	return CreateWorldExperienceAnalyticQueryResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceAnalyticQueryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryResponseData {
	if (json == null) return json;
	return {
		'range': CreateListingTagRenameRequestFromJSON(json['range']),
		'name': json['name'],
		'agg': json['agg'],
		'interval': json['interval'],
		'groupBy': json['groupBy'] ?? undefined,
		'series': ((json['series'] as Array<any>).map(CreateWorldExperienceAnalyticQueryResponseDataSeriesFromJSON)),
	};
}
export function CreateWorldExperienceAnalyticQueryResponseDataToJSON(value?: CreateWorldExperienceAnalyticQueryResponseData | null): any {
	if (value == null) return value;
	return {
		'range': CreateListingTagRenameRequestToJSON(value.range),
		'name': value.name,
		'agg': value.agg,
		'interval': value.interval,
		'groupBy': value.groupBy,
		'series': ((value.series as Array<any>).map(CreateWorldExperienceAnalyticQueryResponseDataSeriesToJSON)),
	};
}
