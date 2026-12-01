import { CreateVaultMarketProOrderResponse, CreateVaultMarketProOrderResponseFromJSON, CreateVaultMarketProOrderResponseToJSON } from './CreateVaultMarketProOrderResponse.ts';
import { ListVaultMarketProLinksItem, ListVaultMarketProLinksItemFromJSON, ListVaultMarketProLinksItemToJSON } from './ListVaultMarketProLinksItem.ts';
export interface CreateVaultMarketProOcoResponse {
	a: CreateVaultMarketProOrderResponse;
	b: CreateVaultMarketProOrderResponse;
	link: ListVaultMarketProLinksItem;
}
export function CreateVaultMarketProOcoResponseFromJSON(json: any): CreateVaultMarketProOcoResponse {
	return CreateVaultMarketProOcoResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketProOcoResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProOcoResponse {
	if (json == null) return json;
	return {
		'a': CreateVaultMarketProOrderResponseFromJSON(json['a']),
		'b': CreateVaultMarketProOrderResponseFromJSON(json['b']),
		'link': ListVaultMarketProLinksItemFromJSON(json['link']),
	};
}
export function CreateVaultMarketProOcoResponseToJSON(value?: CreateVaultMarketProOcoResponse | null): any {
	if (value == null) return value;
	return {
		'a': CreateVaultMarketProOrderResponseToJSON(value.a),
		'b': CreateVaultMarketProOrderResponseToJSON(value.b),
		'link': ListVaultMarketProLinksItemToJSON(value.link),
	};
}
