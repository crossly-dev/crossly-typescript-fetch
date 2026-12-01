import { GetListingWordRuleResponseData, GetListingWordRuleResponseDataFromJSON, GetListingWordRuleResponseDataToJSON } from './GetListingWordRuleResponseData.ts';
export interface GetListingWordRuleResponse {
	data: GetListingWordRuleResponseData;
}
export function GetListingWordRuleResponseFromJSON(json: any): GetListingWordRuleResponse {
	return GetListingWordRuleResponseFromJSONTyped(json, false);
}
export function GetListingWordRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingWordRuleResponse {
	if (json == null) return json;
	return {
		'data': GetListingWordRuleResponseDataFromJSON(json['data']),
	};
}
export function GetListingWordRuleResponseToJSON(value?: GetListingWordRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetListingWordRuleResponseDataToJSON(value.data),
	};
}
