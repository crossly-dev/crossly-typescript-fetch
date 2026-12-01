import { ListVaultMarketPaperOrdersItem, ListVaultMarketPaperOrdersItemFromJSON, ListVaultMarketPaperOrdersItemToJSON } from './ListVaultMarketPaperOrdersItem.ts';
export interface CreateVaultMarketPaperOrderCancelResponse {
	playMoney: boolean;
	label: string;
	order: ListVaultMarketPaperOrdersItem;
}
export function CreateVaultMarketPaperOrderCancelResponseFromJSON(json: any): CreateVaultMarketPaperOrderCancelResponse {
	return CreateVaultMarketPaperOrderCancelResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPaperOrderCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperOrderCancelResponse {
	if (json == null) return json;
	return {
		'playMoney': json['playMoney'],
		'label': json['label'],
		'order': ListVaultMarketPaperOrdersItemFromJSON(json['order']),
	};
}
export function CreateVaultMarketPaperOrderCancelResponseToJSON(value?: CreateVaultMarketPaperOrderCancelResponse | null): any {
	if (value == null) return value;
	return {
		'playMoney': value.playMoney,
		'label': value.label,
		'order': ListVaultMarketPaperOrdersItemToJSON(value.order),
	};
}
