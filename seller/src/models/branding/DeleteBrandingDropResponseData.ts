import { exists } from '../../runtime.ts';
import { DeleteBrandingDropResponseDataDrop, DeleteBrandingDropResponseDataDropFromJSON, DeleteBrandingDropResponseDataDropToJSON } from './DeleteBrandingDropResponseDataDrop.ts';
export interface DeleteBrandingDropResponseData {
	deleted: boolean;
	drop?: DeleteBrandingDropResponseDataDrop | null;
}
export function DeleteBrandingDropResponseDataFromJSON(json: any): DeleteBrandingDropResponseData {
	return DeleteBrandingDropResponseDataFromJSONTyped(json, false);
}
export function DeleteBrandingDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBrandingDropResponseData {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
		'drop': !exists(json, 'drop') ? undefined : DeleteBrandingDropResponseDataDropFromJSON(json['drop']),
	};
}
export function DeleteBrandingDropResponseDataToJSON(value?: DeleteBrandingDropResponseData | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
		'drop': DeleteBrandingDropResponseDataDropToJSON(value.drop),
	};
}
