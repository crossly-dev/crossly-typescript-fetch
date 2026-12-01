import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldPropertyPlotPhotoRequest {
  url: string;
  buildKey: string;
  source?: UpdateWorldPropertyPlotPhotoRequestSourceEnum;
}

export enum UpdateWorldPropertyPlotPhotoRequestSourceEnum {
  Capture = 'capture',
  Render = 'render'
}

export function UpdateWorldPropertyPlotPhotoRequestFromJSON(json: any): UpdateWorldPropertyPlotPhotoRequest {
  return UpdateWorldPropertyPlotPhotoRequestFromJSONTyped(json, false);
}

export function UpdateWorldPropertyPlotPhotoRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyPlotPhotoRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'buildKey': json['buildKey'],
    'source': !exists(json, 'source') ? undefined : json['source'],
  };
}

export function UpdateWorldPropertyPlotPhotoRequestToJSON(value?: UpdateWorldPropertyPlotPhotoRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'buildKey': value.buildKey,
    'source': value.source,
  };
}

