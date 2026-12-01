import { ListWeb3AuctionsItem, ListWeb3AuctionsItemFromJSON, ListWeb3AuctionsItemToJSON } from './ListWeb3AuctionsItem.ts';
export interface CreateWeb3AuctionResponse {
	auction: ListWeb3AuctionsItem;
}
export function CreateWeb3AuctionResponseFromJSON(json: any): CreateWeb3AuctionResponse {
	return CreateWeb3AuctionResponseFromJSONTyped(json, false);
}
export function CreateWeb3AuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3AuctionResponse {
	if (json == null) return json;
	return {
		'auction': ListWeb3AuctionsItemFromJSON(json['auction']),
	};
}
export function CreateWeb3AuctionResponseToJSON(value?: CreateWeb3AuctionResponse | null): any {
	if (value == null) return value;
	return {
		'auction': ListWeb3AuctionsItemToJSON(value.auction),
	};
}
