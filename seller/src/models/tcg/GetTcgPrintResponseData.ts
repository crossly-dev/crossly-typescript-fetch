import { GetTcgPrintResponseDataFiles, GetTcgPrintResponseDataFilesFromJSON, GetTcgPrintResponseDataFilesToJSON } from './GetTcgPrintResponseDataFiles.ts';
import { WH, WHFromJSON, WHToJSON } from '../common/WH.ts';
export interface GetTcgPrintResponseData {
	game: string;
	cards: number;
	sheets: number;
	trimMm: WH;
	bleedMm: number;
	safeMm: number;
	files: GetTcgPrintResponseDataFiles;
}
export function GetTcgPrintResponseDataFromJSON(json: any): GetTcgPrintResponseData {
	return GetTcgPrintResponseDataFromJSONTyped(json, false);
}
export function GetTcgPrintResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgPrintResponseData {
	if (json == null) return json;
	return {
		'game': json['game'],
		'cards': json['cards'],
		'sheets': json['sheets'],
		'trimMm': WHFromJSON(json['trimMm']),
		'bleedMm': json['bleedMm'],
		'safeMm': json['safeMm'],
		'files': GetTcgPrintResponseDataFilesFromJSON(json['files']),
	};
}
export function GetTcgPrintResponseDataToJSON(value?: GetTcgPrintResponseData | null): any {
	if (value == null) return value;
	return {
		'game': value.game,
		'cards': value.cards,
		'sheets': value.sheets,
		'trimMm': WHToJSON(value.trimMm),
		'bleedMm': value.bleedMm,
		'safeMm': value.safeMm,
		'files': GetTcgPrintResponseDataFilesToJSON(value.files),
	};
}
