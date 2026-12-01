import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgCreatorGamePrintResponseDataFiles {
  set: string;
  sheet: string;
  proof: string;
}

export function GetTcgCreatorGamePrintResponseDataFilesFromJSON(json: any): GetTcgCreatorGamePrintResponseDataFiles {
  return GetTcgCreatorGamePrintResponseDataFilesFromJSONTyped(json, false);
}

export function GetTcgCreatorGamePrintResponseDataFilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePrintResponseDataFiles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'set': json['set'],
    'sheet': json['sheet'],
    'proof': json['proof'],
  };
}

export function GetTcgCreatorGamePrintResponseDataFilesToJSON(value?: GetTcgCreatorGamePrintResponseDataFiles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'set': value.set,
    'sheet': value.sheet,
    'proof': value.proof,
  };
}

