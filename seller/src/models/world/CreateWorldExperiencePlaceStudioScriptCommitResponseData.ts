import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSONTyped,
  CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON,
} from './CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint.ts';

export interface CreateWorldExperiencePlaceStudioScriptCommitResponseData {
  path: string;
  nodeId: string;
  seq: number;
  source: string;
  lint: Array<CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint>;
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioScriptCommitResponseData {
  return CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioScriptCommitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'path': json['path'],
    'nodeId': json['nodeId'],
    'seq': json['seq'],
    'source': json['source'],
    'lint': ((json['lint'] as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON)),
  };
}

export function CreateWorldExperiencePlaceStudioScriptCommitResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioScriptCommitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'path': value.path,
    'nodeId': value.nodeId,
    'seq': value.seq,
    'source': value.source,
    'lint': ((value.lint as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON)),
  };
}

