import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropControlRequest {
  endsAt?: string;
}

export function CreateBrandingDropControlRequestFromJSON(json: any): CreateBrandingDropControlRequest {
  return CreateBrandingDropControlRequestFromJSONTyped(json, false);
}

export function CreateBrandingDropControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropControlRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
  };
}

export function CreateBrandingDropControlRequestToJSON(value?: CreateBrandingDropControlRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'endsAt': value.endsAt,
  };
}

