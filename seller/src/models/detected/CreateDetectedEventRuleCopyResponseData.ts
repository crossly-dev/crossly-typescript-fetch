import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRuleCopyResponseDataCopied,
  CreateDetectedEventRuleCopyResponseDataCopiedFromJSON,
  CreateDetectedEventRuleCopyResponseDataCopiedFromJSONTyped,
  CreateDetectedEventRuleCopyResponseDataCopiedToJSON,
} from './CreateDetectedEventRuleCopyResponseDataCopied.ts';
import {
  CreateDetectedEventRuleCopyResponseDataSkipped,
  CreateDetectedEventRuleCopyResponseDataSkippedFromJSON,
  CreateDetectedEventRuleCopyResponseDataSkippedFromJSONTyped,
  CreateDetectedEventRuleCopyResponseDataSkippedToJSON,
} from './CreateDetectedEventRuleCopyResponseDataSkipped.ts';

export interface CreateDetectedEventRuleCopyResponseData {
  copied: Array<CreateDetectedEventRuleCopyResponseDataCopied>;
  skipped: Array<CreateDetectedEventRuleCopyResponseDataSkipped>;
}

export function CreateDetectedEventRuleCopyResponseDataFromJSON(json: any): CreateDetectedEventRuleCopyResponseData {
  return CreateDetectedEventRuleCopyResponseDataFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleCopyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'copied': ((json['copied'] as Array<any>).map(CreateDetectedEventRuleCopyResponseDataCopiedFromJSON)),
    'skipped': ((json['skipped'] as Array<any>).map(CreateDetectedEventRuleCopyResponseDataSkippedFromJSON)),
  };
}

export function CreateDetectedEventRuleCopyResponseDataToJSON(value?: CreateDetectedEventRuleCopyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'copied': ((value.copied as Array<any>).map(CreateDetectedEventRuleCopyResponseDataCopiedToJSON)),
    'skipped': ((value.skipped as Array<any>).map(CreateDetectedEventRuleCopyResponseDataSkippedToJSON)),
  };
}

