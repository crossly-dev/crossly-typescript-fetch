import { exists, mapValues } from '../../runtime.ts';
export interface CreateMagicScanRequest {
  imageUrls?: Array<string>;
  hint?: string;
  matchMode?: CreateMagicScanRequestMatchModeEnum;
  imageUrl?: string;
}

export enum CreateMagicScanRequestMatchModeEnum {
  Off = 'off',
  Auto = 'auto',
  ReviewAll = 'review_all'
}

export function CreateMagicScanRequestFromJSON(json: any): CreateMagicScanRequest {
  return CreateMagicScanRequestFromJSONTyped(json, false);
}

export function CreateMagicScanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicScanRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imageUrls': !exists(json, 'imageUrls') ? undefined : json['imageUrls'],
    'hint': !exists(json, 'hint') ? undefined : json['hint'],
    'matchMode': !exists(json, 'matchMode') ? undefined : json['matchMode'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function CreateMagicScanRequestToJSON(value?: CreateMagicScanRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imageUrls': value.imageUrls,
    'hint': value.hint,
    'matchMode': value.matchMode,
    'imageUrl': value.imageUrl,
  };
}

