export interface GetWorldGameMineAssetsUsedResponseDataItems {
	kind: GetWorldGameMineAssetsUsedResponseDataItemsKindEnum;
	/** A stable key: the upload's sha256, the Toolbox asset id, or the script / file path. */
	key: string;
	name: string;
	/** The public path an upload is served at (/api/public/mml/assets/<sha>.<ext>); null for scripts and Toolbox rows. */
	path?: string | null;
	bytes?: number | null;
	/** One line: "1,240 triangles", "Server script", "Paid Toolbox model". */
	detail?: string | null;
	/** The places (3D world) whose published version ships it. */
	places: Array<string>;
}
export enum GetWorldGameMineAssetsUsedResponseDataItemsKindEnum {
	File = 'file',
	Image = 'image',
	Toolbox = 'toolbox',
	Script = 'script',
	Sound = 'sound',
	Mesh = 'mesh'
}
export function GetWorldGameMineAssetsUsedResponseDataItemsFromJSON(json: any): GetWorldGameMineAssetsUsedResponseDataItems {
	return GetWorldGameMineAssetsUsedResponseDataItemsFromJSONTyped(json, false);
}
export function GetWorldGameMineAssetsUsedResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineAssetsUsedResponseDataItems {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'key': json['key'],
		'name': json['name'],
		'path': json['path'] ?? undefined,
		'bytes': json['bytes'] ?? undefined,
		'detail': json['detail'] ?? undefined,
		'places': json['places'],
	};
}
export function GetWorldGameMineAssetsUsedResponseDataItemsToJSON(value?: GetWorldGameMineAssetsUsedResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'key': value.key,
		'name': value.name,
		'path': value.path,
		'bytes': value.bytes,
		'detail': value.detail,
		'places': value.places,
	};
}
