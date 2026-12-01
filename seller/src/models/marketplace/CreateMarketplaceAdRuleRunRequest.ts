import { exists, mapValues } from '../../runtime.ts';
export interface CreateMarketplaceAdRuleRunRequest {
  dryRun?: boolean;
}

export function CreateMarketplaceAdRuleRunRequestFromJSON(json: any): CreateMarketplaceAdRuleRunRequest {
  return CreateMarketplaceAdRuleRunRequestFromJSONTyped(json, false);
}

export function CreateMarketplaceAdRuleRunRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMarketplaceAdRuleRunRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateMarketplaceAdRuleRunRequestToJSON(value?: CreateMarketplaceAdRuleRunRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'dryRun': value.dryRun,
  };
}

