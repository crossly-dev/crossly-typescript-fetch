export interface ListTcgCreatorGamePacksItem {
	packId: string;
	acquiredAt: Date;
}
export function ListTcgCreatorGamePacksItemFromJSON(json: any): ListTcgCreatorGamePacksItem {
	return ListTcgCreatorGamePacksItemFromJSONTyped(json, false);
}
export function ListTcgCreatorGamePacksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorGamePacksItem {
	if (json == null) return json;
	return {
		'packId': json['packId'],
		'acquiredAt': (new Date(json['acquiredAt'])),
	};
}
export function ListTcgCreatorGamePacksItemToJSON(value?: ListTcgCreatorGamePacksItem | null): any {
	if (value == null) return value;
	return {
		'packId': value.packId,
		'acquiredAt': (value.acquiredAt.toISOString()),
	};
}
