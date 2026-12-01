import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAnalyticExperimentRequestApplyPrice,
  CreateAnalyticExperimentRequestApplyPriceFromJSON,
  CreateAnalyticExperimentRequestApplyPriceFromJSONTyped,
  CreateAnalyticExperimentRequestApplyPriceToJSON,
} from './CreateAnalyticExperimentRequestApplyPrice.ts';
import {
  CreateAnalyticExperimentRequestArms,
  CreateAnalyticExperimentRequestArmsFromJSON,
  CreateAnalyticExperimentRequestArmsFromJSONTyped,
  CreateAnalyticExperimentRequestArmsToJSON,
} from './CreateAnalyticExperimentRequestArms.ts';

export interface CreateAnalyticExperimentRequest {
  name: string;
  hypothesis?: string;
  kind: CreateAnalyticExperimentRequestKindEnum;
  field: CreateAnalyticExperimentRequestFieldEnum;
  primaryMetric: CreateAnalyticExperimentRequestPrimaryMetricEnum;
  plannedDays?: number;
  arms: Array<CreateAnalyticExperimentRequestArms>;
  changeAt?: Date;
  applyPrice?: CreateAnalyticExperimentRequestApplyPrice;
}

export enum CreateAnalyticExperimentRequestKindEnum {
  Split = 'split',
  Sequential = 'sequential'
}/**
*/
export enum CreateAnalyticExperimentRequestFieldEnum {
  Title = 'title',
  Price = 'price',
  Photos = 'photos',
  Description = 'description',
  Shipping = 'shipping',
  Category = 'category',
  Marketplace = 'marketplace',
  Other = 'other'
}/**
*/
export enum CreateAnalyticExperimentRequestPrimaryMetricEnum {
  FavoriteRate = 'favorite_rate',
  ViewToOfferRate = 'view_to_offer_rate',
  ViewsPerDay = 'views_per_day',
  FavoritesPerDay = 'favorites_per_day',
  OffersPerDay = 'offers_per_day',
  Sale = 'sale'
}

export function CreateAnalyticExperimentRequestFromJSON(json: any): CreateAnalyticExperimentRequest {
  return CreateAnalyticExperimentRequestFromJSONTyped(json, false);
}

export function CreateAnalyticExperimentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticExperimentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'hypothesis': !exists(json, 'hypothesis') ? undefined : json['hypothesis'],
    'kind': json['kind'],
    'field': json['field'],
    'primaryMetric': json['primaryMetric'],
    'plannedDays': !exists(json, 'plannedDays') ? undefined : json['plannedDays'],
    'arms': ((json['arms'] as Array<any>).map(CreateAnalyticExperimentRequestArmsFromJSON)),
    'changeAt': !exists(json, 'changeAt') ? undefined : (new Date(json['changeAt'])),
    'applyPrice': !exists(json, 'applyPrice') ? undefined : CreateAnalyticExperimentRequestApplyPriceFromJSON(json['applyPrice']),
  };
}

export function CreateAnalyticExperimentRequestToJSON(value?: CreateAnalyticExperimentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'hypothesis': value.hypothesis,
    'kind': value.kind,
    'field': value.field,
    'primaryMetric': value.primaryMetric,
    'plannedDays': value.plannedDays,
    'arms': ((value.arms as Array<any>).map(CreateAnalyticExperimentRequestArmsToJSON)),
    'changeAt': value.changeAt === undefined ? undefined : (value.changeAt.toISOString()),
    'applyPrice': CreateAnalyticExperimentRequestApplyPriceToJSON(value.applyPrice),
  };
}

