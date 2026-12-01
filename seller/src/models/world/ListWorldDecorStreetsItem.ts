import { exists } from '../../runtime.ts';
import { IdName, IdNameFromJSON, IdNameToJSON } from '../common/IdName.ts';
import { ListWorldDecorStreetsItemDecor, ListWorldDecorStreetsItemDecorFromJSON, ListWorldDecorStreetsItemDecorToJSON } from './ListWorldDecorStreetsItemDecor.ts';
export interface ListWorldDecorStreetsItem {
	street: string;
	name: string;
	/** Crossly's street (Main Street, a neighbourhood): only ops may change it. */
	platform: boolean;
	/** Whether the caller may change it. */
	canEdit: boolean;
	decor: ListWorldDecorStreetsItemDecor;
	/** The store the street belongs to (s5-65; null: a platform street, or not stamped yet = the default store). */
	storeId?: string | null;
	store?: IdName | null;
}
export function ListWorldDecorStreetsItemFromJSON(json: any): ListWorldDecorStreetsItem {
	return ListWorldDecorStreetsItemFromJSONTyped(json, false);
}
export function ListWorldDecorStreetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorStreetsItem {
	if (json == null) return json;
	return {
		'street': json['street'],
		'name': json['name'],
		'platform': json['platform'],
		'canEdit': json['canEdit'],
		'decor': ListWorldDecorStreetsItemDecorFromJSON(json['decor']),
		'storeId': json['storeId'] ?? undefined,
		'store': !exists(json, 'store') ? undefined : IdNameFromJSON(json['store']),
	};
}
export function ListWorldDecorStreetsItemToJSON(value?: ListWorldDecorStreetsItem | null): any {
	if (value == null) return value;
	return {
		'street': value.street,
		'name': value.name,
		'platform': value.platform,
		'canEdit': value.canEdit,
		'decor': ListWorldDecorStreetsItemDecorToJSON(value.decor),
		'storeId': value.storeId,
		'store': IdNameToJSON(value.store),
	};
}
