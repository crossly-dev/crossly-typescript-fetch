import { exists } from '../../runtime.ts';
import { CreateWorldConventionFullRequestPromotion, CreateWorldConventionFullRequestPromotionFromJSON, CreateWorldConventionFullRequestPromotionToJSON } from './CreateWorldConventionFullRequestPromotion.ts';
import { CreateWorldConventionFullRequestSellerLimits, CreateWorldConventionFullRequestSellerLimitsFromJSON, CreateWorldConventionFullRequestSellerLimitsToJSON } from './CreateWorldConventionFullRequestSellerLimits.ts';
import { CreateWorldConventionFullRequestTiers, CreateWorldConventionFullRequestTiersFromJSON, CreateWorldConventionFullRequestTiersToJSON } from './CreateWorldConventionFullRequestTiers.ts';
export interface CreateWorldConventionFullRequest {
	title: string;
	/** The venue to rent and its days (inclusive). */
	venueId: string;
	startsOn: string;
	endsOn: string;
	rail: CreateWorldConventionFullRequestRailEnum;
	tiers: Array<CreateWorldConventionFullRequestTiers>;
	description?: string | null;
	theme?: CreateWorldConventionFullRequestThemeEnum;
	categorySlug?: string | null;
	/** Opening hours each day, in the convention's timezone. */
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
	if (json == null) return json;
	return {
		'title': json['title'],
		'venueId': json['venueId'],
		'startsOn': json['startsOn'],
		'endsOn': json['endsOn'],
		'rail': json['rail'],
		'tiers': ((json['tiers'] as Array<any>).map(CreateWorldConventionFullRequestTiersFromJSON)),
		'description': json['description'] ?? undefined,
		'theme': json['theme'] ?? undefined,
		'categorySlug': json['categorySlug'] ?? undefined,
		'opensHour': json['opensHour'] ?? undefined,
		'closesHour': json['closesHour'] ?? undefined,
		'timezone': json['timezone'] ?? undefined,
		'bookingMode': json['bookingMode'] ?? undefined,
		'revenueShareBps': json['revenueShareBps'] ?? undefined,
		'sellerLimits': !exists(json, 'sellerLimits') ? undefined : CreateWorldConventionFullRequestSellerLimitsFromJSON(json['sellerLimits']),
		'promotion': !exists(json, 'promotion') ? undefined : CreateWorldConventionFullRequestPromotionFromJSON(json['promotion']),
	};
}
export function CreateWorldConventionFullRequestToJSON(value?: CreateWorldConventionFullRequest | null): any {
	if (value == null) return value;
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
