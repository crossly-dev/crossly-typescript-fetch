import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorImportResponseDataResultIssues,
  GetCreatorImportResponseDataResultIssuesFromJSON,
  GetCreatorImportResponseDataResultIssuesFromJSONTyped,
  GetCreatorImportResponseDataResultIssuesToJSON,
} from './GetCreatorImportResponseDataResultIssues.ts';
import {
  GetCreatorImportResponseDataResultPreview,
  GetCreatorImportResponseDataResultPreviewFromJSON,
  GetCreatorImportResponseDataResultPreviewFromJSONTyped,
  GetCreatorImportResponseDataResultPreviewToJSON,
} from './GetCreatorImportResponseDataResultPreview.ts';

export interface GetCreatorImportResponseDataResult {
  ok: boolean;
  format?: GetCreatorImportResponseDataResultFormatEnum;
  issues: Array<GetCreatorImportResponseDataResultIssues>;
  preview: Array<GetCreatorImportResponseDataResultPreview>;
}

export enum GetCreatorImportResponseDataResultFormatEnum {
  CardSet = 'card_set',
  Wearable = 'wearable',
  Model = 'model',
  Decor = 'decor',
  Interactive = 'interactive',
  CardGame = 'card_game'
}

export function GetCreatorImportResponseDataResultFromJSON(json: any): GetCreatorImportResponseDataResult {
  return GetCreatorImportResponseDataResultFromJSONTyped(json, false);
}

export function GetCreatorImportResponseDataResultFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorImportResponseDataResult {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'format': !exists(json, 'format') ? undefined : json['format'],
    'issues': ((json['issues'] as Array<any>).map(GetCreatorImportResponseDataResultIssuesFromJSON)),
    'preview': ((json['preview'] as Array<any>).map(GetCreatorImportResponseDataResultPreviewFromJSON)),
  };
}

export function GetCreatorImportResponseDataResultToJSON(value?: GetCreatorImportResponseDataResult | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'format': value.format,
    'issues': ((value.issues as Array<any>).map(GetCreatorImportResponseDataResultIssuesToJSON)),
    'preview': ((value.preview as Array<any>).map(GetCreatorImportResponseDataResultPreviewToJSON)),
  };
}

