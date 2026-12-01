import { exists } from '../../runtime.ts';
import { CreateBuyerMonitorRequestQuery, CreateBuyerMonitorRequestQueryFromJSON, CreateBuyerMonitorRequestQueryToJSON } from './CreateBuyerMonitorRequestQuery.ts';
export interface CreateBuyerMonitorRequest {
	name: string;
	kind: CreateBuyerMonitorRequestKindEnum;
	query?: CreateBuyerMonitorRequestQuery;
	delivery?: CreateBuyerMonitorRequestDeliveryEnum;
	webhookUrl?: string;
}
export enum CreateBuyerMonitorRequestKindEnum {
	NewListing = 'new_listing',
	PriceDrop = 'price_drop',
	BackInStock = 'back_in_stock'
}/**
*/
export enum CreateBuyerMonitorRequestDeliveryEnum {
	Webhook = 'webhook',
	Poll = 'poll'
}
export function CreateBuyerMonitorRequestFromJSON(json: any): CreateBuyerMonitorRequest {
	return CreateBuyerMonitorRequestFromJSONTyped(json, false);
}
export function CreateBuyerMonitorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMonitorRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'kind': json['kind'],
		'query': !exists(json, 'query') ? undefined : CreateBuyerMonitorRequestQueryFromJSON(json['query']),
		'delivery': json['delivery'] ?? undefined,
		'webhookUrl': json['webhookUrl'] ?? undefined,
	};
}
export function CreateBuyerMonitorRequestToJSON(value?: CreateBuyerMonitorRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'kind': value.kind,
		'query': CreateBuyerMonitorRequestQueryToJSON(value.query),
		'delivery': value.delivery,
		'webhookUrl': value.webhookUrl,
	};
}
