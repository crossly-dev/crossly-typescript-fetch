import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSONTyped,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON,
} from './CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint.ts';
import {
  GetWorldExperiencePlaceStudioScriptResponseDataDraft,
  GetWorldExperiencePlaceStudioScriptResponseDataDraftFromJSON,
  GetWorldExperiencePlaceStudioScriptResponseDataDraftFromJSONTyped,
  GetWorldExperiencePlaceStudioScriptResponseDataDraftToJSON,
} from './GetWorldExperiencePlaceStudioScriptResponseDataDraft.ts';

export interface GetWorldExperiencePlaceStudioScriptResponseData {
  seq: number;
  path: string;
  nodeId: string;
  _class: string;
  context: GetWorldExperiencePlaceStudioScriptResponseDataContextEnum;
  source: string;
  lint: Array<CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint>;
  draft?: GetWorldExperiencePlaceStudioScriptResponseDataDraft | null;
}

export enum GetWorldExperiencePlaceStudioScriptResponseDataContextEnum {
  Server = 'server',
  Client = 'client',
  Module = 'module'
}

export function GetWorldExperiencePlaceStudioScriptResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioScriptResponseData {
  return GetWorldExperiencePlaceStudioScriptResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioScriptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioScriptResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'path': json['path'],
    'nodeId': json['nodeId'],
    '_class': json['class'],
    'context': json['context'],
    'source': json['source'],
    'lint': ((json['lint'] as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON)),
    'draft': !exists(json, 'draft') ? undefined : GetWorldExperiencePlaceStudioScriptResponseDataDraftFromJSON(json['draft']),
  };
}

export function GetWorldExperiencePlaceStudioScriptResponseDataToJSON(value?: GetWorldExperiencePlaceStudioScriptResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'path': value.path,
    'nodeId': value.nodeId,
    'class': value._class,
    'context': value.context,
    'source': value.source,
    'lint': ((value.lint as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON)),
    'draft': GetWorldExperiencePlaceStudioScriptResponseDataDraftToJSON(value.draft),
  };
}

