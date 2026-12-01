import { ListStorefrontConsignmentConsignorsItem, ListStorefrontConsignmentConsignorsItemFromJSON, ListStorefrontConsignmentConsignorsItemToJSON } from './ListStorefrontConsignmentConsignorsItem.ts';
export interface CreateStorefrontConsignmentConsignorResponse {
	data: ListStorefrontConsignmentConsignorsItem;
}
export function CreateStorefrontConsignmentConsignorResponseFromJSON(json: any): CreateStorefrontConsignmentConsignorResponse {
	return CreateStorefrontConsignmentConsignorResponseFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorResponse {
	if (json == null) return json;
	return {
		'data': ListStorefrontConsignmentConsignorsItemFromJSON(json['data']),
	};
}
export function CreateStorefrontConsignmentConsignorResponseToJSON(value?: CreateStorefrontConsignmentConsignorResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListStorefrontConsignmentConsignorsItemToJSON(value.data),
	};
}
