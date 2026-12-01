export interface AnalyticExperimentResponseDataArms {
	id: string;
	label: string;
	listingId?: string | null;
	platformListingId?: string | null;
	platform?: string | null;
	title: string;
	imageUrl?: string | null;
	snapshot: { [key: string]: any; };
	window: { [key: string]: any; };
	exposureDays: number;
	views?: number | null;
	favorites?: number | null;
	offers: number;
	sold: boolean;
	daysToSale?: number | null;
	rates: { [key: string]: any; };
}
export function AnalyticExperimentResponseDataArmsFromJSON(json: any): AnalyticExperimentResponseDataArms {
	return AnalyticExperimentResponseDataArmsFromJSONTyped(json, false);
}
export function AnalyticExperimentResponseDataArmsFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataArms {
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
		'window': json['window'],
		'exposureDays': json['exposureDays'],
		'views': json['views'] ?? undefined,
		'favorites': json['favorites'] ?? undefined,
		'offers': json['offers'],
		'sold': json['sold'],
		'daysToSale': json['daysToSale'] ?? undefined,
		'rates': json['rates'],
	};
}
export function AnalyticExperimentResponseDataArmsToJSON(value?: AnalyticExperimentResponseDataArms | null): any {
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
		'window': value.window,
		'exposureDays': value.exposureDays,
		'views': value.views,
		'favorites': value.favorites,
		'offers': value.offers,
		'sold': value.sold,
		'daysToSale': value.daysToSale,
		'rates': value.rates,
	};
}
