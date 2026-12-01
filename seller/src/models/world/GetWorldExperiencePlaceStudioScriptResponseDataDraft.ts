import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSONTyped,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON,
} from './CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint.ts';

export interface GetWorldExperiencePlaceStudioScriptResponseDataDraft {
  source: string;
  baseSource: string;
  stale: boolean;
  updatedAt: string;
  lint: Array<CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint>;
}

export function GetWorldExperiencePlaceStudioScriptResponseDataDraftFromJSON(json: any): GetWorldExperiencePlaceStudioScriptResponseDataDraft {
  return GetWorldExperiencePlaceStudioScriptResponseDataDraftFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioScriptResponseDataDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioScriptResponseDataDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'baseSource': json['baseSource'],
    'stale': json['stale'],
    'updatedAt': json['updatedAt'],
    'lint': ((json['lint'] as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON)),
  };
}

export function GetWorldExperiencePlaceStudioScriptResponseDataDraftToJSON(value?: GetWorldExperiencePlaceStudioScriptResponseDataDraft | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'baseSource': value.baseSource,
    'stale': value.stale,
    'updatedAt': value.updatedAt,
    'lint': ((value.lint as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON)),
  };
}

