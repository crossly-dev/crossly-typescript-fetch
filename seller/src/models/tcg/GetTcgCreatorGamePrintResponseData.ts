import { exists, mapValues } from '../../runtime.ts';
import {
  GetTcgCreatorGamePrintResponseDataFiles,
  GetTcgCreatorGamePrintResponseDataFilesFromJSON,
  GetTcgCreatorGamePrintResponseDataFilesFromJSONTyped,
  GetTcgCreatorGamePrintResponseDataFilesToJSON,
} from './GetTcgCreatorGamePrintResponseDataFiles.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'game': json['game'],
    'name': json['name'],
    'version': !exists(json, 'version') ? undefined : json['version'],
    'liveVersion': !exists(json, 'liveVersion') ? undefined : json['liveVersion'],
    'files': GetTcgCreatorGamePrintResponseDataFilesFromJSON(json['files']),
  };
}

export function GetTcgCreatorGamePrintResponseDataToJSON(value?: GetTcgCreatorGamePrintResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'game': value.game,
    'name': value.name,
    'version': value.version,
    'liveVersion': value.liveVersion,
    'files': GetTcgCreatorGamePrintResponseDataFilesToJSON(value.files),
  };
}

