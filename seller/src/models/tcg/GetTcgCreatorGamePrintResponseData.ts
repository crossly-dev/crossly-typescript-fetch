import { GetTcgCreatorGamePrintResponseDataFiles, GetTcgCreatorGamePrintResponseDataFilesFromJSON, GetTcgCreatorGamePrintResponseDataFilesToJSON } from './GetTcgCreatorGamePrintResponseDataFiles.ts';
export interface GetTcgCreatorGamePrintResponseData {
	game: string;
	name: string;
	version?: number | null;
	liveVersion?: number | null;
	files: GetTcgCreatorGamePrintResponseDataFiles;
}
export function GetTcgCreatorGamePrintResponseDataFromJSON(json: any): GetTcgCreatorGamePrintResponseData {
	return GetTcgCreatorGamePrintResponseDataFromJSONTyped(json, false);
}
export function GetTcgCreatorGamePrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePrintResponseData {
	if (json == null) return json;
	return {
		'game': json['game'],
		'name': json['name'],
		'version': json['version'] ?? undefined,
		'liveVersion': json['liveVersion'] ?? undefined,
		'files': GetTcgCreatorGamePrintResponseDataFilesFromJSON(json['files']),
	};
}
export function GetTcgCreatorGamePrintResponseDataToJSON(value?: GetTcgCreatorGamePrintResponseData | null): any {
	if (value == null) return value;
	return {
		'game': value.game,
		'name': value.name,
		'version': value.version,
		'liveVersion': value.liveVersion,
		'files': GetTcgCreatorGamePrintResponseDataFilesToJSON(value.files),
	};
}
