import { CreateVaultMarketProOrderResponse, CreateVaultMarketProOrderResponseFromJSON, CreateVaultMarketProOrderResponseToJSON } from './CreateVaultMarketProOrderResponse.ts';
import { ListVaultMarketProLinksItem, ListVaultMarketProLinksItemFromJSON, ListVaultMarketProLinksItemToJSON } from './ListVaultMarketProLinksItem.ts';
export interface CreateVaultMarketProTrailingStopResponse {
	order: CreateVaultMarketProOrderResponse;
	link: ListVaultMarketProLinksItem;
}
export function CreateVaultMarketProTrailingStopResponseFromJSON(json: any): CreateVaultMarketProTrailingStopResponse {
	return CreateVaultMarketProTrailingStopResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketProTrailingStopResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProTrailingStopResponse {
	if (json == null) return json;
	return {
		'order': CreateVaultMarketProOrderResponseFromJSON(json['order']),
		'link': ListVaultMarketProLinksItemFromJSON(json['link']),
	};
}
export function CreateVaultMarketProTrailingStopResponseToJSON(value?: CreateVaultMarketProTrailingStopResponse | null): any {
	if (value == null) return value;
	return {
		'order': CreateVaultMarketProOrderResponseToJSON(value.order),
		'link': ListVaultMarketProLinksItemToJSON(value.link),
	};
}
