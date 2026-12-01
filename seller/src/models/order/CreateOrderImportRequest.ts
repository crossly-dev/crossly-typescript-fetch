import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderImportRequest {
  days: number | null;
  /**
   * `platform` (singular) kept for back-compat with existing callers.
   */
  platform?: string;
  platforms?: Array<string>;
}

export function CreateOrderImportRequestFromJSON(json: any): CreateOrderImportRequest {
  return CreateOrderImportRequestFromJSONTyped(json, false);
}

export function CreateOrderImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
  };
}

export function CreateOrderImportRequestToJSON(value?: CreateOrderImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'platform': value.platform,
    'platforms': value.platforms,
  };
}

