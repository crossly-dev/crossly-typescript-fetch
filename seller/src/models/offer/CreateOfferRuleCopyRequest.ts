import { exists, mapValues } from '../../runtime.ts';
export interface CreateOfferRuleCopyRequest {
  platforms: Array<string>;
  overwrite?: boolean;
}

export function CreateOfferRuleCopyRequestFromJSON(json: any): CreateOfferRuleCopyRequest {
  return CreateOfferRuleCopyRequestFromJSONTyped(json, false);
}

export function CreateOfferRuleCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRuleCopyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platforms': json['platforms'],
    'overwrite': !exists(json, 'overwrite') ? undefined : json['overwrite'],
  };
}

export function CreateOfferRuleCopyRequestToJSON(value?: CreateOfferRuleCopyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platforms': value.platforms,
    'overwrite': value.overwrite,
  };
}

