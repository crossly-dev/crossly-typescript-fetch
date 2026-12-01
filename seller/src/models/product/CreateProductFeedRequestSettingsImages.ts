import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedRequestSettingsImages {
  primaryIndex?: number;
  maxAdditional?: number;
  skipVideos?: boolean;
}

export function CreateProductFeedRequestSettingsImagesFromJSON(json: any): CreateProductFeedRequestSettingsImages {
  return CreateProductFeedRequestSettingsImagesFromJSONTyped(json, false);
}

export function CreateProductFeedRequestSettingsImagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettingsImages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'primaryIndex': !exists(json, 'primaryIndex') ? undefined : json['primaryIndex'],
    'maxAdditional': !exists(json, 'maxAdditional') ? undefined : json['maxAdditional'],
    'skipVideos': !exists(json, 'skipVideos') ? undefined : json['skipVideos'],
  };
}

export function CreateProductFeedRequestSettingsImagesToJSON(value?: CreateProductFeedRequestSettingsImages | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'primaryIndex': value.primaryIndex,
    'maxAdditional': value.maxAdditional,
    'skipVideos': value.skipVideos,
  };
}

