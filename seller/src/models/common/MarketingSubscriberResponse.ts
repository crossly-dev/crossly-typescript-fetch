import { ListMarketingSubscribersItem, ListMarketingSubscribersItemFromJSON, ListMarketingSubscribersItemToJSON } from '../marketing/ListMarketingSubscribersItem.ts';
export interface MarketingSubscriberResponse {
	data: ListMarketingSubscribersItem;
}
export function MarketingSubscriberResponseFromJSON(json: any): MarketingSubscriberResponse {
	return MarketingSubscriberResponseFromJSONTyped(json, false);
}
export function MarketingSubscriberResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): MarketingSubscriberResponse {
	if (json == null) return json;
	return {
		'data': ListMarketingSubscribersItemFromJSON(json['data']),
	};
}
export function MarketingSubscriberResponseToJSON(value?: MarketingSubscriberResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListMarketingSubscribersItemToJSON(value.data),
	};
}
