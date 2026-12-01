import { GetAnalyticExperimentByIdResponseDataArmsRates, GetAnalyticExperimentByIdResponseDataArmsRatesFromJSON, GetAnalyticExperimentByIdResponseDataArmsRatesToJSON } from './GetAnalyticExperimentByIdResponseDataArmsRates.ts';
import { GetAnalyticExperimentByIdResponseDataArmsWindow, GetAnalyticExperimentByIdResponseDataArmsWindowFromJSON, GetAnalyticExperimentByIdResponseDataArmsWindowToJSON } from './GetAnalyticExperimentByIdResponseDataArmsWindow.ts';
export interface GetAnalyticExperimentByIdResponseDataArms {
	id: string;
	label: string;
	listingId?: string | null;
	platformListingId?: string | null;
	platform?: string | null;
	title: string;
	imageUrl?: string | null;
	snapshot: { [key: string]: any; };
	window: GetAnalyticExperimentByIdResponseDataArmsWindow;
	exposureDays: number;
	views?: number | null;
	favorites?: number | null;
	offers: number;
	sold: boolean;
	daysToSale?: number | null;
	rates: GetAnalyticExperimentByIdResponseDataArmsRates;
}
export function GetAnalyticExperimentByIdResponseDataArmsFromJSON(json: any): GetAnalyticExperimentByIdResponseDataArms {
	return GetAnalyticExperimentByIdResponseDataArmsFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseDataArmsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataArms {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'listingId': json['listingId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'snapshot': json['snapshot'],
		'window': GetAnalyticExperimentByIdResponseDataArmsWindowFromJSON(json['window']),
		'exposureDays': json['exposureDays'],
		'views': json['views'] ?? undefined,
		'favorites': json['favorites'] ?? undefined,
		'offers': json['offers'],
		'sold': json['sold'],
		'daysToSale': json['daysToSale'] ?? undefined,
		'rates': GetAnalyticExperimentByIdResponseDataArmsRatesFromJSON(json['rates']),
	};
}
export function GetAnalyticExperimentByIdResponseDataArmsToJSON(value?: GetAnalyticExperimentByIdResponseDataArms | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'listingId': value.listingId,
		'platformListingId': value.platformListingId,
		'platform': value.platform,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'snapshot': value.snapshot,
		'window': GetAnalyticExperimentByIdResponseDataArmsWindowToJSON(value.window),
		'exposureDays': value.exposureDays,
		'views': value.views,
		'favorites': value.favorites,
		'offers': value.offers,
		'sold': value.sold,
		'daysToSale': value.daysToSale,
		'rates': GetAnalyticExperimentByIdResponseDataArmsRatesToJSON(value.rates),
	};
}
