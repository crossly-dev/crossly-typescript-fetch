import { DeleteListingWordRuleResponseData, DeleteListingWordRuleResponseDataFromJSON, DeleteListingWordRuleResponseDataToJSON } from './DeleteListingWordRuleResponseData.ts';
export interface DeleteListingWordRuleResponse {
	data: DeleteListingWordRuleResponseData;
}
export function DeleteListingWordRuleResponseFromJSON(json: any): DeleteListingWordRuleResponse {
	return DeleteListingWordRuleResponseFromJSONTyped(json, false);
}
export function DeleteListingWordRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteListingWordRuleResponse {
	if (json == null) return json;
	return {
		'data': DeleteListingWordRuleResponseDataFromJSON(json['data']),
	};
}
export function DeleteListingWordRuleResponseToJSON(value?: DeleteListingWordRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteListingWordRuleResponseDataToJSON(value.data),
	};
}
