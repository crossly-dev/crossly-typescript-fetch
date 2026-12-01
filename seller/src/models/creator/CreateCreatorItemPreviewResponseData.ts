import { exists, mapValues } from '../../runtime.ts';
export interface CreateCreatorItemPreviewResponseData {
  url: string;
  sha256: string;
}

export function CreateCreatorItemPreviewResponseDataFromJSON(json: any): CreateCreatorItemPreviewResponseData {
  return CreateCreatorItemPreviewResponseDataFromJSONTyped(json, false);
}

export function CreateCreatorItemPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'sha256': json['sha256'],
  };
}

export function CreateCreatorItemPreviewResponseDataToJSON(value?: CreateCreatorItemPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'sha256': value.sha256,
  };
}

