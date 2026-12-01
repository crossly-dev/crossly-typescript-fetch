import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicAutoRunSwipeRequest {
  acceptedKeys?: Array<string>;
  rejectedKeys?: Array<string>;
  itemRef?: string;
}

export function CreateMagicAutoRunSwipeRequestFromJSON(json: any): CreateMagicAutoRunSwipeRequest {
  return CreateMagicAutoRunSwipeRequestFromJSONTyped(json, false);
}

export function CreateMagicAutoRunSwipeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoRunSwipeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acceptedKeys': !exists(json, 'acceptedKeys') ? undefined : json['acceptedKeys'],
    'rejectedKeys': !exists(json, 'rejectedKeys') ? undefined : json['rejectedKeys'],
    'itemRef': !exists(json, 'itemRef') ? undefined : json['itemRef'],
  };
}

export function CreateMagicAutoRunSwipeRequestToJSON(value?: CreateMagicAutoRunSwipeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acceptedKeys': value.acceptedKeys,
    'rejectedKeys': value.rejectedKeys,
    'itemRef': value.itemRef,
  };
}

