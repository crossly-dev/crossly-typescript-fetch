import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgPrintResponseDataFiles {
  proof: string;
  proofTemplate: string;
  sheetLetter: string;
  sheetA4: string;
  set: string;
  cardSvgTemplate: string;
  back: string;
}

export function GetTcgPrintResponseDataFilesFromJSON(json: any): GetTcgPrintResponseDataFiles {
  return GetTcgPrintResponseDataFilesFromJSONTyped(json, false);
}

export function GetTcgPrintResponseDataFilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgPrintResponseDataFiles {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proof': json['proof'],
    'proofTemplate': json['proofTemplate'],
    'sheetLetter': json['sheetLetter'],
    'sheetA4': json['sheetA4'],
    'set': json['set'],
    'cardSvgTemplate': json['cardSvgTemplate'],
    'back': json['back'],
  };
}

export function GetTcgPrintResponseDataFilesToJSON(value?: GetTcgPrintResponseDataFiles | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proof': value.proof,
    'proofTemplate': value.proofTemplate,
    'sheetLetter': value.sheetLetter,
    'sheetA4': value.sheetA4,
    'set': value.set,
    'cardSvgTemplate': value.cardSvgTemplate,
    'back': value.back,
  };
}

