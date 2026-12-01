import { ListStorefrontConsignmentIntakesItem, ListStorefrontConsignmentIntakesItemFromJSON, ListStorefrontConsignmentIntakesItemToJSON } from './ListStorefrontConsignmentIntakesItem.ts';
export interface CreateStorefrontConsignmentIntakeDeclineResponse {
	data: ListStorefrontConsignmentIntakesItem;
}
export function CreateStorefrontConsignmentIntakeDeclineResponseFromJSON(json: any): CreateStorefrontConsignmentIntakeDeclineResponse {
	return CreateStorefrontConsignmentIntakeDeclineResponseFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentIntakeDeclineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeDeclineResponse {
	if (json == null) return json;
	return {
		'data': ListStorefrontConsignmentIntakesItemFromJSON(json['data']),
	};
}
export function CreateStorefrontConsignmentIntakeDeclineResponseToJSON(value?: CreateStorefrontConsignmentIntakeDeclineResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListStorefrontConsignmentIntakesItemToJSON(value.data),
	};
}
