import { AnalyticExperimentResponseDataDaily, AnalyticExperimentResponseDataDailyFromJSON, AnalyticExperimentResponseDataDailyToJSON } from '../common/AnalyticExperimentResponseDataDaily.ts';
import { AnalyticExperimentResponseDataRecommendation, AnalyticExperimentResponseDataRecommendationFromJSON, AnalyticExperimentResponseDataRecommendationToJSON } from '../common/AnalyticExperimentResponseDataRecommendation.ts';
import { GetAnalyticExperimentByIdResponseDataArms, GetAnalyticExperimentByIdResponseDataArmsFromJSON, GetAnalyticExperimentByIdResponseDataArmsToJSON } from './GetAnalyticExperimentByIdResponseDataArms.ts';
import { GetAnalyticExperimentByIdResponseDataPrimary, GetAnalyticExperimentByIdResponseDataPrimaryFromJSON, GetAnalyticExperimentByIdResponseDataPrimaryToJSON } from './GetAnalyticExperimentByIdResponseDataPrimary.ts';
export interface GetAnalyticExperimentByIdResponseData {
	hypothesis?: string | null;
	notes?: string | null;
	plannedEndAt?: string | null;
	stoppedAt?: string | null;
	conclusion?: string | null;
	winnerArmId?: string | null;
	caveat?: GetAnalyticExperimentByIdResponseDataCaveatEnum;
	arms: Array<GetAnalyticExperimentByIdResponseDataArms>;
	primary: Array<GetAnalyticExperimentByIdResponseDataPrimary>;
	guardrails: Array<GetAnalyticExperimentByIdResponseDataPrimary>;
	daily: Array<AnalyticExperimentResponseDataDaily>;
	recommendation: AnalyticExperimentResponseDataRecommendation;
	id: string;
	name: string;
	status: GetAnalyticExperimentByIdResponseDataStatusEnum;
	kind: GetAnalyticExperimentByIdResponseDataKindEnum;
	field: GetAnalyticExperimentByIdResponseDataFieldEnum;
	startedAt?: string | null;
	verdict: GetAnalyticExperimentByIdResponseDataVerdictEnum;
	primaryMetric: GetAnalyticExperimentByIdResponseDataPrimaryMetricEnum;
	daysRunning: number;
	winnerLabel?: string | null;
}
export enum GetAnalyticExperimentByIdResponseDataCaveatEnum {
	BeforeAfter = 'before_after',
	CrossMarketplace = 'cross_marketplace'
}/**
*/
export enum GetAnalyticExperimentByIdResponseDataStatusEnum {
	Draft = 'draft',
	Running = 'running',
	Concluded = 'concluded',
	Stopped = 'stopped'
}/**
*/
export enum GetAnalyticExperimentByIdResponseDataKindEnum {
	Split = 'split',
	Sequential = 'sequential'
}/**
*/
export enum GetAnalyticExperimentByIdResponseDataFieldEnum {
	Description = 'description',
	Category = 'category',
	Shipping = 'shipping',
	Title = 'title',
	Price = 'price',
	Photos = 'photos',
	Marketplace = 'marketplace',
	Other = 'other'
}/**
*/
export enum GetAnalyticExperimentByIdResponseDataVerdictEnum {
	Insufficient = 'insufficient',
	BBetter = 'b_better',
	ABetter = 'a_better',
	NoDifference = 'no_difference',
	LeadingB = 'leading_b',
	LeadingA = 'leading_a'
}/**
*/
export enum GetAnalyticExperimentByIdResponseDataPrimaryMetricEnum {
	Sale = 'sale',
	FavoriteRate = 'favorite_rate',
	ViewToOfferRate = 'view_to_offer_rate',
	ViewsPerDay = 'views_per_day',
	FavoritesPerDay = 'favorites_per_day',
	OffersPerDay = 'offers_per_day'
}
export function GetAnalyticExperimentByIdResponseDataFromJSON(json: any): GetAnalyticExperimentByIdResponseData {
	return GetAnalyticExperimentByIdResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseData {
	if (json == null) return json;
	return {
		'hypothesis': json['hypothesis'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'plannedEndAt': json['plannedEndAt'] ?? undefined,
		'stoppedAt': json['stoppedAt'] ?? undefined,
		'conclusion': json['conclusion'] ?? undefined,
		'winnerArmId': json['winnerArmId'] ?? undefined,
		'caveat': json['caveat'] ?? undefined,
		'arms': ((json['arms'] as Array<any>).map(GetAnalyticExperimentByIdResponseDataArmsFromJSON)),
		'primary': ((json['primary'] as Array<any>).map(GetAnalyticExperimentByIdResponseDataPrimaryFromJSON)),
		'guardrails': ((json['guardrails'] as Array<any>).map(GetAnalyticExperimentByIdResponseDataPrimaryFromJSON)),
		'daily': ((json['daily'] as Array<any>).map(AnalyticExperimentResponseDataDailyFromJSON)),
		'recommendation': AnalyticExperimentResponseDataRecommendationFromJSON(json['recommendation']),
		'id': json['id'],
		'name': json['name'],
		'status': json['status'],
		'kind': json['kind'],
		'field': json['field'],
		'startedAt': json['startedAt'] ?? undefined,
		'verdict': json['verdict'],
		'primaryMetric': json['primaryMetric'],
		'daysRunning': json['daysRunning'],
		'winnerLabel': json['winnerLabel'] ?? undefined,
	};
}
export function GetAnalyticExperimentByIdResponseDataToJSON(value?: GetAnalyticExperimentByIdResponseData | null): any {
	if (value == null) return value;
	return {
		'hypothesis': value.hypothesis,
		'notes': value.notes,
		'plannedEndAt': value.plannedEndAt,
		'stoppedAt': value.stoppedAt,
		'conclusion': value.conclusion,
		'winnerArmId': value.winnerArmId,
		'caveat': value.caveat,
		'arms': ((value.arms as Array<any>).map(GetAnalyticExperimentByIdResponseDataArmsToJSON)),
		'primary': ((value.primary as Array<any>).map(GetAnalyticExperimentByIdResponseDataPrimaryToJSON)),
		'guardrails': ((value.guardrails as Array<any>).map(GetAnalyticExperimentByIdResponseDataPrimaryToJSON)),
		'daily': ((value.daily as Array<any>).map(AnalyticExperimentResponseDataDailyToJSON)),
		'recommendation': AnalyticExperimentResponseDataRecommendationToJSON(value.recommendation),
		'id': value.id,
		'name': value.name,
		'status': value.status,
		'kind': value.kind,
		'field': value.field,
		'startedAt': value.startedAt,
		'verdict': value.verdict,
		'primaryMetric': value.primaryMetric,
		'daysRunning': value.daysRunning,
		'winnerLabel': value.winnerLabel,
	};
}
