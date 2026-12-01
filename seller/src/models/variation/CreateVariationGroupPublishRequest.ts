import { exists, mapValues } from '../../runtime.ts';
export interface CreateVariationGroupPublishRequest {
  platforms: Array<string>;
  accountSlot?: number;
}

export function CreateVariationGroupPublishRequestFromJSON(json: any): CreateVariationGroupPublishRequest {
  return CreateVariationGroupPublishRequestFromJSONTyped(json, false);
}

export function CreateVariationGroupPublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
  };
}

export function CreateVariationGroupPublishRequestToJSON(value?: CreateVariationGroupPublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'accountSlot': value.accountSlot,
  };
}

