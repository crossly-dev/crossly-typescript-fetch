/** How fresh the document is: built on every fetch, or rebuilt at most every N hours and served from a copy. */
export interface ListProductFeedsItemSettingsRefresh {
	mode: string;
}
export function ListProductFeedsItemSettingsRefreshFromJSON(json: any): ListProductFeedsItemSettingsRefresh {
	return ListProductFeedsItemSettingsRefreshFromJSONTyped(json, false);
}
export function ListProductFeedsItemSettingsRefreshFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemSettingsRefresh {
	if (json == null) return json;
	return {
		'mode': json['mode'],
	};
}
export function ListProductFeedsItemSettingsRefreshToJSON(value?: ListProductFeedsItemSettingsRefresh | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
	};
}
