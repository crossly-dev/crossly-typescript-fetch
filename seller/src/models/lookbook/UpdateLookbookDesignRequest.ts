import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLookbookDesignRequest {
  document: any | null;
  baseVersion?: number | null;
}

export function UpdateLookbookDesignRequestFromJSON(json: any): UpdateLookbookDesignRequest {
  return UpdateLookbookDesignRequestFromJSONTyped(json, false);
}

export function UpdateLookbookDesignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLookbookDesignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'document': json['document'],
    'baseVersion': !exists(json, 'baseVersion') ? undefined : json['baseVersion'],
  };
}

export function UpdateLookbookDesignRequestToJSON(value?: UpdateLookbookDesignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'document': value.document,
    'baseVersion': value.baseVersion,
  };
}

