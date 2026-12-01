import { exists, mapValues } from '../../runtime.ts';
import {
  PathText,
  PathTextFromJSON,
  PathTextFromJSONTyped,
  PathTextToJSON,
} from '../common/PathText.ts';

export interface GetCreatorTemplateResponseData {
  format: GetCreatorTemplateResponseDataFormatEnum;
  files: Array<PathText>;
}

export enum GetCreatorTemplateResponseDataFormatEnum {
  CardSet = 'card_set',
  Wearable = 'wearable',
  Model = 'model',
  Decor = 'decor',
  Interactive = 'interactive',
  CardGame = 'card_game'
}

export function GetCreatorTemplateResponseDataFromJSON(json: any): GetCreatorTemplateResponseData {
  return GetCreatorTemplateResponseDataFromJSONTyped(json, false);
}

export function GetCreatorTemplateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorTemplateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'format': json['format'],
    'files': ((json['files'] as Array<any>).map(PathTextFromJSON)),
  };
}

export function GetCreatorTemplateResponseDataToJSON(value?: GetCreatorTemplateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'format': value.format,
    'files': ((value.files as Array<any>).map(PathTextToJSON)),
  };
}

