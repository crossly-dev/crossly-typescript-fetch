import { ListWorldPackagesItem, ListWorldPackagesItemFromJSON, ListWorldPackagesItemToJSON } from './ListWorldPackagesItem.ts';
export interface DeleteWorldPackageResponse {
	data: ListWorldPackagesItem;
}
export function DeleteWorldPackageResponseFromJSON(json: any): DeleteWorldPackageResponse {
	return DeleteWorldPackageResponseFromJSONTyped(json, false);
}
export function DeleteWorldPackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPackageResponse {
	if (json == null) return json;
	return {
		'data': ListWorldPackagesItemFromJSON(json['data']),
	};
}
export function DeleteWorldPackageResponseToJSON(value?: DeleteWorldPackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldPackagesItemToJSON(value.data),
	};
}
