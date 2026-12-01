import { SummaryIncomplete, SummaryIncompleteFromJSON, SummaryIncompleteToJSON } from '../common/SummaryIncomplete.ts';
export interface UpdateStorefrontSettingResponseDataPolicySummary {
	shipping: SummaryIncomplete;
	_return: SummaryIncomplete;
	payment: SummaryIncomplete;
}
export function UpdateStorefrontSettingResponseDataPolicySummaryFromJSON(json: any): UpdateStorefrontSettingResponseDataPolicySummary {
	return UpdateStorefrontSettingResponseDataPolicySummaryFromJSONTyped(json, false);
}
export function UpdateStorefrontSettingResponseDataPolicySummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponseDataPolicySummary {
	if (json == null) return json;
	return {
		'shipping': SummaryIncompleteFromJSON(json['shipping']),
		'_return': SummaryIncompleteFromJSON(json['return']),
		'payment': SummaryIncompleteFromJSON(json['payment']),
	};
}
export function UpdateStorefrontSettingResponseDataPolicySummaryToJSON(value?: UpdateStorefrontSettingResponseDataPolicySummary | null): any {
	if (value == null) return value;
	return {
		'shipping': SummaryIncompleteToJSON(value.shipping),
		'return': SummaryIncompleteToJSON(value._return),
		'payment': SummaryIncompleteToJSON(value.payment),
	};
}
