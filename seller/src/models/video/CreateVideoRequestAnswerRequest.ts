import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoRequestAnswerRequest {
  videoUrl: string;
  note?: string | null;
}

export function CreateVideoRequestAnswerRequestFromJSON(json: any): CreateVideoRequestAnswerRequest {
  return CreateVideoRequestAnswerRequestFromJSONTyped(json, false);
}

export function CreateVideoRequestAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestAnswerRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'videoUrl': json['videoUrl'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateVideoRequestAnswerRequestToJSON(value?: CreateVideoRequestAnswerRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'videoUrl': value.videoUrl,
    'note': value.note,
  };
}

