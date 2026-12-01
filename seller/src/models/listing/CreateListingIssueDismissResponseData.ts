import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingIssueDismissResponseData {
  key: string;
  /**
   * ISO; null = dismissed for good.
   */
  until?: string | null;
}

export function CreateListingIssueDismissResponseDataFromJSON(json: any): CreateListingIssueDismissResponseData {
  return CreateListingIssueDismissResponseDataFromJSONTyped(json, false);
}

export function CreateListingIssueDismissResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueDismissResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'until': !exists(json, 'until') ? undefined : json['until'],
  };
}

export function CreateListingIssueDismissResponseDataToJSON(value?: CreateListingIssueDismissResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'until': value.until,
  };
}

