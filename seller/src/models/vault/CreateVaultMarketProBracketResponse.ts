import { CreateVaultMarketProOrderResponse, CreateVaultMarketProOrderResponseFromJSON, CreateVaultMarketProOrderResponseToJSON } from './CreateVaultMarketProOrderResponse.ts';
import { ListVaultMarketProLinksItem, ListVaultMarketProLinksItemFromJSON, ListVaultMarketProLinksItemToJSON } from './ListVaultMarketProLinksItem.ts';
export interface CreateVaultMarketProBracketResponse {
	entry: CreateVaultMarketProOrderResponse;
	link: ListVaultMarketProLinksItem;
}
export function CreateVaultMarketProBracketResponseFromJSON(json: any): CreateVaultMarketProBracketResponse {
	return CreateVaultMarketProBracketResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketProBracketResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketProBracketResponse {
	if (json == null) return json;
	return {
		'entry': CreateVaultMarketProOrderResponseFromJSON(json['entry']),
		'link': ListVaultMarketProLinksItemFromJSON(json['link']),
	};
}
export function CreateVaultMarketProBracketResponseToJSON(value?: CreateVaultMarketProBracketResponse | null): any {
	if (value == null) return value;
	return {
		'entry': CreateVaultMarketProOrderResponseToJSON(value.entry),
		'link': ListVaultMarketProLinksItemToJSON(value.link),
	};
}
