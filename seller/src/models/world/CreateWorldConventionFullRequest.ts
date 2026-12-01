import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldConventionFullRequestPromotion,
  CreateWorldConventionFullRequestPromotionFromJSON,
  CreateWorldConventionFullRequestPromotionFromJSONTyped,
  CreateWorldConventionFullRequestPromotionToJSON,
} from './CreateWorldConventionFullRequestPromotion.ts';
import {
  CreateWorldConventionFullRequestSellerLimits,
  CreateWorldConventionFullRequestSellerLimitsFromJSON,
  CreateWorldConventionFullRequestSellerLimitsFromJSONTyped,
  CreateWorldConventionFullRequestSellerLimitsToJSON,
} from './CreateWorldConventionFullRequestSellerLimits.ts';
import {
  CreateWorldConventionFullRequestTiers,
  CreateWorldConventionFullRequestTiersFromJSON,
  CreateWorldConventionFullRequestTiersFromJSONTyped,
  CreateWorldConventionFullRequestTiersToJSON,
} from './CreateWorldConventionFullRequestTiers.ts';

export interface CreateWorldConventionFullRequest {
  title: string;
  /**
   * The venue to rent and its days (inclusive).
   */
  venueId: string;
  startsOn: string;
  endsOn: string;
  rail: CreateWorldConventionFullRequestRailEnum;
  tiers: Array<CreateWorldConventionFullRequestTiers>;
  description?: string | null;
  theme?: CreateWorldConventionFullRequestThemeEnum;
  categorySlug?: string | null;
  /**
   * Opening hours each day, in the convention's timezone.
   */
  opensHour?: number;
  closesHour?: number;
  timezone?: string;
  bookingMode?: CreateWorldConventionFullRequestBookingModeEnum;
  revenueShareBps?: number;
  sellerLimits?: CreateWorldConventionFullRequestSellerLimits;
  promotion?: CreateWorldConventionFullRequestPromotion;
}

export enum CreateWorldConventionFullRequestRailEnum {
  Cash = 'cash',
  Cbx = 'cbx'
}/**
*/
export enum CreateWorldConventionFullRequestThemeEnum {
  Classic = 'classic',
  Neon = 'neon',
  Gallery = 'gallery',
  Arcade = 'arcade',
  MarketHall = 'market_hall',
  Garden = 'garden'
}/**
*/
export enum CreateWorldConventionFullRequestBookingModeEnum {
  Open = 'open',
  Application = 'application'
}

export function CreateWorldConventionFullRequestFromJSON(json: any): CreateWorldConventionFullRequest {
  return CreateWorldConventionFullRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionFullRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionFullRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'venueId': json['venueId'],
    'startsOn': json['startsOn'],
    'endsOn': json['endsOn'],
    'rail': json['rail'],
    'tiers': ((json['tiers'] as Array<any>).map(CreateWorldConventionFullRequestTiersFromJSON)),
    'description': !exists(json, 'description') ? undefined : json['description'],
    'theme': !exists(json, 'theme') ? undefined : json['theme'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'opensHour': !exists(json, 'opensHour') ? undefined : json['opensHour'],
    'closesHour': !exists(json, 'closesHour') ? undefined : json['closesHour'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
    'bookingMode': !exists(json, 'bookingMode') ? undefined : json['bookingMode'],
    'revenueShareBps': !exists(json, 'revenueShareBps') ? undefined : json['revenueShareBps'],
    'sellerLimits': !exists(json, 'sellerLimits') ? undefined : CreateWorldConventionFullRequestSellerLimitsFromJSON(json['sellerLimits']),
    'promotion': !exists(json, 'promotion') ? undefined : CreateWorldConventionFullRequestPromotionFromJSON(json['promotion']),
  };
}

export function CreateWorldConventionFullRequestToJSON(value?: CreateWorldConventionFullRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'venueId': value.venueId,
    'startsOn': value.startsOn,
    'endsOn': value.endsOn,
    'rail': value.rail,
    'tiers': ((value.tiers as Array<any>).map(CreateWorldConventionFullRequestTiersToJSON)),
    'description': value.description,
    'theme': value.theme,
    'categorySlug': value.categorySlug,
    'opensHour': value.opensHour,
    'closesHour': value.closesHour,
    'timezone': value.timezone,
    'bookingMode': value.bookingMode,
    'revenueShareBps': value.revenueShareBps,
    'sellerLimits': CreateWorldConventionFullRequestSellerLimitsToJSON(value.sellerLimits),
    'promotion': CreateWorldConventionFullRequestPromotionToJSON(value.promotion),
  };
}

