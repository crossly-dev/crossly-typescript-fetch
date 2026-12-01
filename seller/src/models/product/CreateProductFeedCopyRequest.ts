import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedCopyRequest {
  storefrontIds: Array<string>;
}

export function CreateProductFeedCopyRequestFromJSON(json: any): CreateProductFeedCopyRequest {
  return CreateProductFeedCopyRequestFromJSONTyped(json, false);
}

export function CreateProductFeedCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontIds': json['storefrontIds'],
  };
}

export function CreateProductFeedCopyRequestToJSON(value?: CreateProductFeedCopyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontIds': value.storefrontIds,
  };
}

