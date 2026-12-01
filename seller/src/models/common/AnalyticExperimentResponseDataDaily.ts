export interface AnalyticExperimentResponseDataDaily {
	date: string;
	armId: string;
	views?: number | null;
	favorites?: number | null;
	offers: number;
}
export function AnalyticExperimentResponseDataDailyFromJSON(json: any): AnalyticExperimentResponseDataDaily {
	return AnalyticExperimentResponseDataDailyFromJSONTyped(json, false);
}
export function AnalyticExperimentResponseDataDailyFromJSONTyped(json: any, ignoreDiscriminator: boolean): AnalyticExperimentResponseDataDaily {
	if (json == null) return json;
	return {
		'date': json['date'],
		'armId': json['armId'],
		'views': json['views'] ?? undefined,
		'favorites': json['favorites'] ?? undefined,
		'offers': json['offers'],
	};
}
export function AnalyticExperimentResponseDataDailyToJSON(value?: AnalyticExperimentResponseDataDaily | null): any {
	if (value == null) return value;
	return {
		'date': value.date,
		'armId': value.armId,
		'views': value.views,
		'favorites': value.favorites,
		'offers': value.offers,
	};
}
