export interface CreateToolboxAssetUseResponseDataInserted {
	seq: number;
	rootIds: Array<string>;
}
export function CreateToolboxAssetUseResponseDataInsertedFromJSON(json: any): CreateToolboxAssetUseResponseDataInserted {
	return CreateToolboxAssetUseResponseDataInsertedFromJSONTyped(json, false);
}
export function CreateToolboxAssetUseResponseDataInsertedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponseDataInserted {
	if (json == null) return json;
	return {
		'seq': json['seq'],
		'rootIds': json['rootIds'],
	};
}
export function CreateToolboxAssetUseResponseDataInsertedToJSON(value?: CreateToolboxAssetUseResponseDataInserted | null): any {
	if (value == null) return value;
	return {
		'seq': value.seq,
		'rootIds': value.rootIds,
	};
}
