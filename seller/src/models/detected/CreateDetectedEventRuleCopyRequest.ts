import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventRuleCopyRequest {
  storefrontIds: Array<string>;
  overwrite?: boolean;
}

export function CreateDetectedEventRuleCopyRequestFromJSON(json: any): CreateDetectedEventRuleCopyRequest {
  return CreateDetectedEventRuleCopyRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontIds': json['storefrontIds'],
    'overwrite': !exists(json, 'overwrite') ? undefined : json['overwrite'],
  };
}

export function CreateDetectedEventRuleCopyRequestToJSON(value?: CreateDetectedEventRuleCopyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontIds': value.storefrontIds,
    'overwrite': value.overwrite,
  };
}

