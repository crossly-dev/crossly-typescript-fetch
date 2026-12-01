import { CreateWeb3OrderResponseOrder, CreateWeb3OrderResponseOrderFromJSON, CreateWeb3OrderResponseOrderToJSON } from './CreateWeb3OrderResponseOrder.ts';
export interface CreateWeb3OrderResponse {
	order: CreateWeb3OrderResponseOrder;
}
export function CreateWeb3OrderResponseFromJSON(json: any): CreateWeb3OrderResponse {
	return CreateWeb3OrderResponseFromJSONTyped(json, false);
}
export function CreateWeb3OrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderResponse {
	if (json == null) return json;
	return {
		'order': CreateWeb3OrderResponseOrderFromJSON(json['order']),
	};
}
export function CreateWeb3OrderResponseToJSON(value?: CreateWeb3OrderResponse | null): any {
	if (value == null) return value;
	return {
		'order': CreateWeb3OrderResponseOrderToJSON(value.order),
	};
}
