import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataPackingClips {
  index: number;
  captureId: string;
  verdict?: GetOrderEvidenceResponseDataPackingClipsVerdictEnum;
  durationMs?: number | null;
  fileBinding?: string | null;
  videoUrl?: string | null;
}

export enum GetOrderEvidenceResponseDataPackingClipsVerdictEnum {
  Partial = 'partial',
  Attested = 'attested',
  Unusable = 'unusable'
}

export function GetOrderEvidenceResponseDataPackingClipsFromJSON(json: any): GetOrderEvidenceResponseDataPackingClips {
  return GetOrderEvidenceResponseDataPackingClipsFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataPackingClipsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataPackingClips {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'captureId': json['captureId'],
    'verdict': !exists(json, 'verdict') ? undefined : json['verdict'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
    'fileBinding': !exists(json, 'fileBinding') ? undefined : json['fileBinding'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
  };
}

export function GetOrderEvidenceResponseDataPackingClipsToJSON(value?: GetOrderEvidenceResponseDataPackingClips | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'captureId': value.captureId,
    'verdict': value.verdict,
    'durationMs': value.durationMs,
    'fileBinding': value.fileBinding,
    'videoUrl': value.videoUrl,
  };
}

