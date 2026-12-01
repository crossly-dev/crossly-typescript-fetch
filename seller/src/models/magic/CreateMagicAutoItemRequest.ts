import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicAutoItemRequest {
  imageUrls: Array<string>;
  hint?: string;
  itemRef?: string;
  mode?: CreateMagicAutoItemRequestModeEnum;
}

export enum CreateMagicAutoItemRequestModeEnum {
  Auto = 'auto',
  ReviewAll = 'review_all'
}

export function CreateMagicAutoItemRequestFromJSON(json: any): CreateMagicAutoItemRequest {
  return CreateMagicAutoItemRequestFromJSONTyped(json, false);
}

export function CreateMagicAutoItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imageUrls': json['imageUrls'],
    'hint': !exists(json, 'hint') ? undefined : json['hint'],
    'itemRef': !exists(json, 'itemRef') ? undefined : json['itemRef'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
  };
}

export function CreateMagicAutoItemRequestToJSON(value?: CreateMagicAutoItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imageUrls': value.imageUrls,
    'hint': value.hint,
    'itemRef': value.itemRef,
    'mode': value.mode,
  };
}

