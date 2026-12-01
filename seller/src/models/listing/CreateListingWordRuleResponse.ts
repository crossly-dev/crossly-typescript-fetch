import { CreateListingWordRuleResponseData, CreateListingWordRuleResponseDataFromJSON, CreateListingWordRuleResponseDataToJSON } from './CreateListingWordRuleResponseData.ts';
export interface CreateListingWordRuleResponse {
	data: CreateListingWordRuleResponseData;
}
export function CreateListingWordRuleResponseFromJSON(json: any): CreateListingWordRuleResponse {
	return CreateListingWordRuleResponseFromJSONTyped(json, false);
}
export function CreateListingWordRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordRuleResponse {
	if (json == null) return json;
	return {
		'data': CreateListingWordRuleResponseDataFromJSON(json['data']),
	};
}
export function CreateListingWordRuleResponseToJSON(value?: CreateListingWordRuleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingWordRuleResponseDataToJSON(value.data),
	};
}
