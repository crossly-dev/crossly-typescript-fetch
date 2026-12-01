import { AnalyticExperimentResponseDataArms, AnalyticExperimentResponseDataArmsFromJSON, AnalyticExperimentResponseDataArmsToJSON } from './AnalyticExperimentResponseDataArms.ts';
import { AnalyticExperimentResponseDataDaily, AnalyticExperimentResponseDataDailyFromJSON, AnalyticExperimentResponseDataDailyToJSON } from './AnalyticExperimentResponseDataDaily.ts';
import { AnalyticExperimentResponseDataPrimary, AnalyticExperimentResponseDataPrimaryFromJSON, AnalyticExperimentResponseDataPrimaryToJSON } from './AnalyticExperimentResponseDataPrimary.ts';
import { AnalyticExperimentResponseDataRecommendation, AnalyticExperimentResponseDataRecommendationFromJSON, AnalyticExperimentResponseDataRecommendationToJSON } from './AnalyticExperimentResponseDataRecommendation.ts';
export interface AnalyticExperimentResponseData {
	hypothesis?: string | null;
	notes?: string | null;
	plannedEndAt?: string | null;
	stoppedAt?: string | null;
	conclusion?: string | null;
	winnerArmId?: string | null;
	caveat?: AnalyticExperimentResponseDataCaveatEnum;
	arms: Array<AnalyticExperimentResponseDataArms>;
	primary: Array<AnalyticExperimentResponseDataPrimary>;
	guardrails: Array<AnalyticExperimentResponseDataPrimary>;
	daily: Array<AnalyticExperimentResponseDataDaily>;
	recommendation: AnalyticExperimentResponseDataRecommendation;
	id: string;
	name: string;
	status: AnalyticExperimentResponseDataStatusEnum;
	kind: AnalyticExperimentResponseDataKindEnum;
	field: AnalyticExperimentResponseDataFieldEnum;
	startedAt?: string | null;
	verdict: AnalyticExperimentResponseDataVerdictEnum;
	primaryMetric: AnalyticExperimentResponseDataPrimaryMetricEnum;
	daysRunning: number;
	winnerLabel?: string | null;
}
export enum AnalyticExperimentResponseDataCaveatEnum {
	BeforeAfter = 'before_after',
	CrossMarketplace = 'cross_marketplace'
}/**
*/
export enum AnalyticExperimentResponseDataStatusEnum {
	Draft = 'draft',
	Running = 'running',
	Concluded = 'concluded',
	Stopped = 'stopped'
}/**
*/
export enum AnalyticExperimentResponseDataKindEnum {
	Split = 'split',
	Sequential = 'sequential'
}/**
*/
export enum AnalyticExperimentResponseDataFieldEnum {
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
export enum AnalyticExperimentResponseDataVerdictEnum {
	Insufficient = 'insufficient',
	BBetter = 'b_better',
	ABetter = 'a_better',
	NoDifference = 'no_difference',
	LeadingB = 'leading_b',
	LeadingA = 'leading_a'
}/**
*/
export enum AnalyticExperimentResponseDataPrimaryMetricEnum {
	Sale = 'sale',
	FavoriteRate = 'favorite_rate',
	ViewToOfferRate = 'view_to_offer_rate',
	ViewsPerDay = 'views_per_day',
	FavoritesPerDay = 'favorites_per_day',
	OffersPerDay = 'offers_per_day'
}
export function AnalyticExperimentResponseDataFromJSON(json: any): AnalyticExperimentResponseData {
	return AnalyticExperimentResponseDataFromJSONTyped(json, false);
}
export function AnalyticExperimentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseData {
	if (json == null) return json;
	return {
		'hypothesis': json['hypothesis'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'plannedEndAt': json['plannedEndAt'] ?? undefined,
		'stoppedAt': json['stoppedAt'] ?? undefined,
		'conclusion': json['conclusion'] ?? undefined,
		'winnerArmId': json['winnerArmId'] ?? undefined,
		'caveat': json['caveat'] ?? undefined,
		'arms': ((json['arms'] as Array<any>).map(AnalyticExperimentResponseDataArmsFromJSON)),
		'primary': ((json['primary'] as Array<any>).map(AnalyticExperimentResponseDataPrimaryFromJSON)),
		'guardrails': ((json['guardrails'] as Array<any>).map(AnalyticExperimentResponseDataPrimaryFromJSON)),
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
export function AnalyticExperimentResponseDataToJSON(value?: AnalyticExperimentResponseData | null): any {
	if (value == null) return value;
	return {
		'hypothesis': value.hypothesis,
		'notes': value.notes,
		'plannedEndAt': value.plannedEndAt,
		'stoppedAt': value.stoppedAt,
		'conclusion': value.conclusion,
		'winnerArmId': value.winnerArmId,
		'caveat': value.caveat,
		'arms': ((value.arms as Array<any>).map(AnalyticExperimentResponseDataArmsToJSON)),
		'primary': ((value.primary as Array<any>).map(AnalyticExperimentResponseDataPrimaryToJSON)),
		'guardrails': ((value.guardrails as Array<any>).map(AnalyticExperimentResponseDataPrimaryToJSON)),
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
