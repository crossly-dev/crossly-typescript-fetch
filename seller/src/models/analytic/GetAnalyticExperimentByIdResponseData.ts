import { exists, mapValues } from '../../runtime.ts';
import {
  AnalyticExperimentResponseDataDaily,
  AnalyticExperimentResponseDataDailyFromJSON,
  AnalyticExperimentResponseDataDailyFromJSONTyped,
  AnalyticExperimentResponseDataDailyToJSON,
} from '../common/AnalyticExperimentResponseDataDaily.ts';
import {
  AnalyticExperimentResponseDataRecommendation,
  AnalyticExperimentResponseDataRecommendationFromJSON,
  AnalyticExperimentResponseDataRecommendationFromJSONTyped,
  AnalyticExperimentResponseDataRecommendationToJSON,
} from '../common/AnalyticExperimentResponseDataRecommendation.ts';
import {
  GetAnalyticExperimentByIdResponseDataArms,
  GetAnalyticExperimentByIdResponseDataArmsFromJSON,
  GetAnalyticExperimentByIdResponseDataArmsFromJSONTyped,
  GetAnalyticExperimentByIdResponseDataArmsToJSON,
} from './GetAnalyticExperimentByIdResponseDataArms.ts';
import {
  GetAnalyticExperimentByIdResponseDataPrimary,
  GetAnalyticExperimentByIdResponseDataPrimaryFromJSON,
  GetAnalyticExperimentByIdResponseDataPrimaryFromJSONTyped,
  GetAnalyticExperimentByIdResponseDataPrimaryToJSON,
} from './GetAnalyticExperimentByIdResponseDataPrimary.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hypothesis': !exists(json, 'hypothesis') ? undefined : json['hypothesis'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'plannedEndAt': !exists(json, 'plannedEndAt') ? undefined : json['plannedEndAt'],
    'stoppedAt': !exists(json, 'stoppedAt') ? undefined : json['stoppedAt'],
    'conclusion': !exists(json, 'conclusion') ? undefined : json['conclusion'],
    'winnerArmId': !exists(json, 'winnerArmId') ? undefined : json['winnerArmId'],
    'caveat': !exists(json, 'caveat') ? undefined : json['caveat'],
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
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'verdict': json['verdict'],
    'primaryMetric': json['primaryMetric'],
    'daysRunning': json['daysRunning'],
    'winnerLabel': !exists(json, 'winnerLabel') ? undefined : json['winnerLabel'],
  };
}

export function GetAnalyticExperimentByIdResponseDataToJSON(value?: GetAnalyticExperimentByIdResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

