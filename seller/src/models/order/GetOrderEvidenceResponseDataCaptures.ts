import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataCaptures {
  id: string;
  kind: string;
  status: string;
  verdict?: string | null;
  videoUrl?: string | null;
  durationMs?: number | null;
  createdAt: Date;
}

export function GetOrderEvidenceResponseDataCapturesFromJSON(json: any): GetOrderEvidenceResponseDataCaptures {
  return GetOrderEvidenceResponseDataCapturesFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataCapturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataCaptures {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'status': json['status'],
    'verdict': !exists(json, 'verdict') ? undefined : json['verdict'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'durationMs': !exists(json, 'durationMs') ? undefined : json['durationMs'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetOrderEvidenceResponseDataCapturesToJSON(value?: GetOrderEvidenceResponseDataCaptures | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'status': value.status,
    'verdict': value.verdict,
    'videoUrl': value.videoUrl,
    'durationMs': value.durationMs,
    'createdAt': (value.createdAt.toISOString()),
  };
}

