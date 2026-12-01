import { ListWorldMeSubscriptionsItem, ListWorldMeSubscriptionsItemFromJSON, ListWorldMeSubscriptionsItemToJSON } from './ListWorldMeSubscriptionsItem.ts';
export interface CreateWorldMeSubscriptionCancelResponse {
	data: ListWorldMeSubscriptionsItem;
}
export function CreateWorldMeSubscriptionCancelResponseFromJSON(json: any): CreateWorldMeSubscriptionCancelResponse {
	return CreateWorldMeSubscriptionCancelResponseFromJSONTyped(json, false);
}
export function CreateWorldMeSubscriptionCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMeSubscriptionCancelResponse {
	if (json == null) return json;
	return {
		'data': ListWorldMeSubscriptionsItemFromJSON(json['data']),
	};
}
export function CreateWorldMeSubscriptionCancelResponseToJSON(value?: CreateWorldMeSubscriptionCancelResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldMeSubscriptionsItemToJSON(value.data),
	};
}
