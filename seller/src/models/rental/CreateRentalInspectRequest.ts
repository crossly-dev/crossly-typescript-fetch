import { exists } from '../../runtime.ts';
import { ItemOk, ItemOkFromJSON, ItemOkToJSON } from '../common/ItemOk.ts';
export interface CreateRentalInspectRequest {
	checklist?: Array<ItemOk>;
	photos?: Array<string>;
	release?: boolean;
}
export function CreateRentalInspectRequestFromJSON(json: any): CreateRentalInspectRequest {
	return CreateRentalInspectRequestFromJSONTyped(json, false);
}
export function CreateRentalInspectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalInspectRequest {
	if (json == null) return json;
	return {
		'checklist': !exists(json, 'checklist') ? undefined : ((json['checklist'] as Array<any>).map(ItemOkFromJSON)),
		'photos': json['photos'] ?? undefined,
		'release': json['release'] ?? undefined,
	};
}
export function CreateRentalInspectRequestToJSON(value?: CreateRentalInspectRequest | null): any {
	if (value == null) return value;
	return {
		'checklist': value.checklist === undefined ? undefined : ((value.checklist as Array<any>).map(ItemOkToJSON)),
		'photos': value.photos,
		'release': value.release,
	};
}
