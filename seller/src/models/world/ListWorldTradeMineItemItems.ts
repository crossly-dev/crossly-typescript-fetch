import { exists } from '../../runtime.ts';
export interface ListWorldTradeMineItemItems {
	verifiedAt?: Date | null;
	failedAt?: Date | null;
}
export function ListWorldTradeMineItemItemsFromJSON(json: any): ListWorldTradeMineItemItems {
	return ListWorldTradeMineItemItemsFromJSONTyped(json, false);
}
export function ListWorldTradeMineItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldTradeMineItemItems {
	if (json == null) return json;
	return {
		'verifiedAt': !exists(json, 'verifiedAt') ? undefined : (json['verifiedAt'] === null ? null : new Date(json['verifiedAt'])),
		'failedAt': !exists(json, 'failedAt') ? undefined : (json['failedAt'] === null ? null : new Date(json['failedAt'])),
	};
}
export function ListWorldTradeMineItemItemsToJSON(value?: ListWorldTradeMineItemItems | null): any {
	if (value == null) return value;
	return {
		'verifiedAt': value.verifiedAt === undefined ? undefined : (value.verifiedAt === null ? null : value.verifiedAt.toISOString()),
		'failedAt': value.failedAt === undefined ? undefined : (value.failedAt === null ? null : value.failedAt.toISOString()),
	};
}
