export interface GetCreatorCreationResponseDataFiles {
	sha256?: string | null;
	kind: GetCreatorCreationResponseDataFilesKindEnum;
	bytes?: number | null;
	path: string;
	reviewed: boolean;
	/** "Copy path" for MML references (./assets/<file>). */
	copyPath?: string | null;
	createdAt?: string | null;
}
export enum GetCreatorCreationResponseDataFilesKindEnum {
	Image = 'image',
	Glb = 'glb',
	Png = 'png',
	Wav = 'wav',
	Mml = 'mml'
}
export function GetCreatorCreationResponseDataFilesFromJSON(json: any): GetCreatorCreationResponseDataFiles {
	return GetCreatorCreationResponseDataFilesFromJSONTyped(json, false);
}
export function GetCreatorCreationResponseDataFilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataFiles {
	if (json == null) return json;
	return {
		'sha256': json['sha256'] ?? undefined,
		'kind': json['kind'],
		'bytes': json['bytes'] ?? undefined,
		'path': json['path'],
		'reviewed': json['reviewed'],
		'copyPath': json['copyPath'] ?? undefined,
		'createdAt': json['createdAt'] ?? undefined,
	};
}
export function GetCreatorCreationResponseDataFilesToJSON(value?: GetCreatorCreationResponseDataFiles | null): any {
	if (value == null) return value;
	return {
		'sha256': value.sha256,
		'kind': value.kind,
		'bytes': value.bytes,
		'path': value.path,
		'reviewed': value.reviewed,
		'copyPath': value.copyPath,
		'createdAt': value.createdAt,
	};
}
