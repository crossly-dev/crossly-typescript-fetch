import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLiveStreamRequest {
  title?: string;
  description?: string | null;
  coverImageUrl?: string | null;
  category?: string | null;
  scheduledAt?: string;
  connectionMethod?: UpdateLiveStreamRequestConnectionMethodEnum;
}

export enum UpdateLiveStreamRequestConnectionMethodEnum {
  Phone = 'phone',
  Browser = 'browser',
  Encoder = 'encoder'
}

export function UpdateLiveStreamRequestFromJSON(json: any): UpdateLiveStreamRequest {
  return UpdateLiveStreamRequestFromJSONTyped(json, false);
}

export function UpdateLiveStreamRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'scheduledAt': !exists(json, 'scheduledAt') ? undefined : json['scheduledAt'],
    'connectionMethod': !exists(json, 'connectionMethod') ? undefined : json['connectionMethod'],
  };
}

export function UpdateLiveStreamRequestToJSON(value?: UpdateLiveStreamRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'category': value.category,
    'scheduledAt': value.scheduledAt,
    'connectionMethod': value.connectionMethod,
  };
}

