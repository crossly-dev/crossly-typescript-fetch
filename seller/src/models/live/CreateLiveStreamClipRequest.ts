import { exists, mapValues } from '../../runtime.ts';
export interface CreateLiveStreamClipRequest {
  startSec: any | null;
  endSec: any | null;
  title?: string;
  listingIds?: Array<string>;
}

export function CreateLiveStreamClipRequestFromJSON(json: any): CreateLiveStreamClipRequest {
  return CreateLiveStreamClipRequestFromJSONTyped(json, false);
}

export function CreateLiveStreamClipRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamClipRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'startSec': json['startSec'],
    'endSec': json['endSec'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
  };
}

export function CreateLiveStreamClipRequestToJSON(value?: CreateLiveStreamClipRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'startSec': value.startSec,
    'endSec': value.endSec,
    'title': value.title,
    'listingIds': value.listingIds,
  };
}

