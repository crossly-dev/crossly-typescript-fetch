import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicAutoItemResponse {
  mode: string;
  runId: string;
  draftId?: string | null;
  title?: string | null;
  confidence: number;
  verdict: CreateMagicAutoItemResponseVerdictEnum;
  decisionIds: Array<string>;
}

export enum CreateMagicAutoItemResponseVerdictEnum {
  None = 'none',
  Accepted = 'accepted',
  Review = 'review'
}

export function CreateMagicAutoItemResponseFromJSON(json: any): CreateMagicAutoItemResponse {
  return CreateMagicAutoItemResponseFromJSONTyped(json, false);
}

export function CreateMagicAutoItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoItemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': json['mode'],
    'runId': json['runId'],
    'draftId': !exists(json, 'draftId') ? undefined : json['draftId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'confidence': json['confidence'],
    'verdict': json['verdict'],
    'decisionIds': json['decisionIds'],
  };
}

export function CreateMagicAutoItemResponseToJSON(value?: CreateMagicAutoItemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'runId': value.runId,
    'draftId': value.draftId,
    'title': value.title,
    'confidence': value.confidence,
    'verdict': value.verdict,
    'decisionIds': value.decisionIds,
  };
}

