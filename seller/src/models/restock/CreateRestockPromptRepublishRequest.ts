import { exists, mapValues } from '../../runtime.ts';
export interface CreateRestockPromptRepublishRequest {
  platforms: Array<string>;
  /**
   * See CrosspostInputSchema — same opt-in for eBay overage.
   */
  confirmOverFreeQuota?: boolean;
}

export function CreateRestockPromptRepublishRequestFromJSON(json: any): CreateRestockPromptRepublishRequest {
  return CreateRestockPromptRepublishRequestFromJSONTyped(json, false);
}

export function CreateRestockPromptRepublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockPromptRepublishRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'confirmOverFreeQuota': !exists(json, 'confirmOverFreeQuota') ? undefined : json['confirmOverFreeQuota'],
  };
}

export function CreateRestockPromptRepublishRequestToJSON(value?: CreateRestockPromptRepublishRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'confirmOverFreeQuota': value.confirmOverFreeQuota,
  };
}

