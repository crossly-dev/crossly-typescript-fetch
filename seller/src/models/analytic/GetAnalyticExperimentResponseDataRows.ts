import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticExperimentResponseDataRows {
  plannedEndAt?: string | null;
  armThumbs: Array<{ [key: string]: any; }>;
  id: string;
  name: string;
  kind: GetAnalyticExperimentResponseDataRowsKindEnum;
  field: GetAnalyticExperimentResponseDataRowsFieldEnum;
  primaryMetric: GetAnalyticExperimentResponseDataRowsPrimaryMetricEnum;
  status: GetAnalyticExperimentResponseDataRowsStatusEnum;
  startedAt?: string | null;
  daysRunning: number;
  arms: number;
  verdict: GetAnalyticExperimentResponseDataRowsVerdictEnum;
  winnerLabel?: string | null;
}

export enum GetAnalyticExperimentResponseDataRowsKindEnum {
  Split = 'split',
  Sequential = 'sequential'
}/**
*/
export enum GetAnalyticExperimentResponseDataRowsFieldEnum {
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
export enum GetAnalyticExperimentResponseDataRowsPrimaryMetricEnum {
  Sale = 'sale',
  FavoriteRate = 'favorite_rate',
  ViewToOfferRate = 'view_to_offer_rate',
  ViewsPerDay = 'views_per_day',
  FavoritesPerDay = 'favorites_per_day',
  OffersPerDay = 'offers_per_day'
}/**
*/
export enum GetAnalyticExperimentResponseDataRowsStatusEnum {
  Draft = 'draft',
  Running = 'running',
  Concluded = 'concluded',
  Stopped = 'stopped'
}/**
*/
export enum GetAnalyticExperimentResponseDataRowsVerdictEnum {
  Insufficient = 'insufficient',
  BBetter = 'b_better',
  ABetter = 'a_better',
  NoDifference = 'no_difference',
  LeadingB = 'leading_b',
  LeadingA = 'leading_a'
}

export function GetAnalyticExperimentResponseDataRowsFromJSON(json: any): GetAnalyticExperimentResponseDataRows {
  return GetAnalyticExperimentResponseDataRowsFromJSONTyped(json, false);
}

export function GetAnalyticExperimentResponseDataRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentResponseDataRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plannedEndAt': !exists(json, 'plannedEndAt') ? undefined : json['plannedEndAt'],
    'armThumbs': json['armThumbs'],
    'id': json['id'],
    'name': json['name'],
    'kind': json['kind'],
    'field': json['field'],
    'primaryMetric': json['primaryMetric'],
    'status': json['status'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'daysRunning': json['daysRunning'],
    'arms': json['arms'],
    'verdict': json['verdict'],
    'winnerLabel': !exists(json, 'winnerLabel') ? undefined : json['winnerLabel'],
  };
}

export function GetAnalyticExperimentResponseDataRowsToJSON(value?: GetAnalyticExperimentResponseDataRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plannedEndAt': value.plannedEndAt,
    'armThumbs': value.armThumbs,
    'id': value.id,
    'name': value.name,
    'kind': value.kind,
    'field': value.field,
    'primaryMetric': value.primaryMetric,
    'status': value.status,
    'startedAt': value.startedAt,
    'daysRunning': value.daysRunning,
    'arms': value.arms,
    'verdict': value.verdict,
    'winnerLabel': value.winnerLabel,
  };
}

