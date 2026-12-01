import { exists, mapValues } from '../../runtime.ts';
export interface KindUrl {
  kind: string;
  url: string;
}

export function KindUrlFromJSON(json: any): KindUrl {
  return KindUrlFromJSONTyped(json, false);
}

export function KindUrlFromJSONTyped(json: any, ignoreDiscriminator: boolean): KindUrl {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'url': json['url'],
  };
}

export function KindUrlToJSON(value?: KindUrl | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'url': value.url,
  };
}

