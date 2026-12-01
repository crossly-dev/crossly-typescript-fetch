import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgPrintResponseDataFiles,
  GetTcgPrintResponseDataFilesFromJSON,
  GetTcgPrintResponseDataFilesFromJSONTyped,
  GetTcgPrintResponseDataFilesToJSON,
} from './GetTcgPrintResponseDataFiles.ts';
import {
  WH,
  WHFromJSON,
  WHFromJSONTyped,
  WHToJSON,
} from '../common/WH.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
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
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

