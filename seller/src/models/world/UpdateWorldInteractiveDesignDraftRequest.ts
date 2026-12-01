import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldInteractiveDesignDraftRequest {
  source: string;
}

export function UpdateWorldInteractiveDesignDraftRequestFromJSON(json: any): UpdateWorldInteractiveDesignDraftRequest {
  return UpdateWorldInteractiveDesignDraftRequestFromJSONTyped(json, false);
}

export function UpdateWorldInteractiveDesignDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldInteractiveDesignDraftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
  };
}

export function UpdateWorldInteractiveDesignDraftRequestToJSON(value?: UpdateWorldInteractiveDesignDraftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
  };
}

