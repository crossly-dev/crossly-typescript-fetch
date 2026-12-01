import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductionDesignConsentRequest {
  optOut: boolean;
}

export function CreateProductionDesignConsentRequestFromJSON(json: any): CreateProductionDesignConsentRequest {
  return CreateProductionDesignConsentRequestFromJSONTyped(json, false);
}

export function CreateProductionDesignConsentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignConsentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'optOut': json['optOut'],
  };
}

export function CreateProductionDesignConsentRequestToJSON(value?: CreateProductionDesignConsentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'optOut': value.optOut,
  };
}

